interface Env {
  GOOGLE_CLIENT_ID: string;
  GOOGLE_CLIENT_SECRET: string;
  GOOGLE_REFRESH_TOKEN: string;
  MAIL_API_KEY: string;
  MAIL_FROM?: string;
  ALLOWED_ORIGINS?: string;
}

const DEFAULT_FROM = "access.norepl@gmail.com";
const MAX_BODY_BYTES = 24 * 1024;

function json(data: unknown, status = 200, headers: HeadersInit = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", ...headers },
  });
}

function allowedOrigin(request: Request, env: Env) {
  const origin = request.headers.get("Origin") || "";
  const allowed = (env.ALLOWED_ORIGINS || "https://access.ts256.ir")
    .split(",").map((value) => value.trim()).filter(Boolean);
  return allowed.includes(origin) ? origin : "";
}

function corsHeaders(origin: string) {
  return {
    "access-control-allow-origin": origin,
    "access-control-allow-methods": "GET, POST, OPTIONS",
    "access-control-allow-headers": "content-type, x-access-mail-key",
    "vary": "Origin",
  };
}

function bytesToBase64(bytes: Uint8Array) {
  let binary = "";
  for (let i = 0; i < bytes.length; i += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  }
  return btoa(binary);
}

function base64Utf8(value: string) {
  return bytesToBase64(new TextEncoder().encode(value));
}

function base64Url(value: string) {
  return base64Utf8(value).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}

function safeHeader(value: string) {
  return value.replace(/[\r\n]/g, " ").trim();
}

function validEmail(value: string) {
  return value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

async function getAccessToken(env: Env): Promise<string> {
  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: env.GOOGLE_CLIENT_ID,
      client_secret: env.GOOGLE_CLIENT_SECRET,
      refresh_token: env.GOOGLE_REFRESH_TOKEN,
      grant_type: "refresh_token",
    }),
  });
  const result = await response.json() as { access_token?: string; error?: string };
  if (!response.ok || !result.access_token) {
    throw new Error("Google OAuth token refresh failed");
  }
  return result.access_token;
}

function buildMimeMessage(input: {
  to: string; subject: string; text: string; html?: string;
}, from: string) {
  const boundary = "access_alt_" + crypto.randomUUID().replace(/-/g, "");
  const subject = "=?UTF-8?B?" + base64Utf8(safeHeader(input.subject)) + "?=";
  const lines = [
    `From: ACCESS <${from}>`,
    `To: ${input.to}`,
    `Subject: ${subject}`,
    "MIME-Version: 1.0",
    `Content-Type: multipart/alternative; boundary="${boundary}"`,
    "",
    `--${boundary}`,
    'Content-Type: text/plain; charset="UTF-8"',
    "Content-Transfer-Encoding: base64",
    "",
    base64Utf8(input.text),
  ];
  if (input.html) {
    lines.push(
      `--${boundary}`,
      'Content-Type: text/html; charset="UTF-8"',
      "Content-Transfer-Encoding: base64",
      "",
      base64Utf8(input.html),
    );
  }
  lines.push(`--${boundary}--`, "");
  return lines.join("\r\n");
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const origin = allowedOrigin(request, env);
    const cors = origin ? corsHeaders(origin) : {};

    if (request.method === "OPTIONS") {
      if (!origin) return new Response(null, { status: 403 });
      return new Response(null, { status: 204, headers: cors });
    }

    const url = new URL(request.url);
    if (request.method === "GET" && url.pathname === "/health") {
      const configured = Boolean(
        env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET &&
        env.GOOGLE_REFRESH_TOKEN && env.MAIL_API_KEY
      );
      return json({
        service: "ACCESS Google Mail",
        status: configured ? "configured" : "awaiting_google_credentials",
        sender: env.MAIL_FROM || DEFAULT_FROM,
      }, configured ? 200 : 503, cors);
    }

    if (url.pathname !== "/send" || request.method !== "POST") {
      return json({ error: "Not found" }, 404, cors);
    }

    if (!origin && request.headers.has("Origin")) {
      return json({ error: "Origin not allowed" }, 403);
    }
    if (!env.MAIL_API_KEY ||
        request.headers.get("x-access-mail-key") !== env.MAIL_API_KEY) {
      return json({ error: "Unauthorized" }, 401, cors);
    }

    const declaredLength = Number(request.headers.get("content-length") || "0");
    if (declaredLength > MAX_BODY_BYTES) {
      return json({ error: "Request too large" }, 413, cors);
    }

    try {
      const rawBody = await request.arrayBuffer();
      if (rawBody.byteLength > MAX_BODY_BYTES) {
        return json({ error: "Request too large" }, 413, cors);
      }
      const input = JSON.parse(new TextDecoder().decode(rawBody)) as {
        to?: string; subject?: string; text?: string; html?: string;
      };
      if (!input.to || !validEmail(input.to) ||
          !input.subject || input.subject.length > 180 ||
          !input.text || input.text.length > 12000 ||
          (input.html && input.html.length > 16000)) {
        return json({ error: "Invalid email payload" }, 400, cors);
      }

      if (!env.GOOGLE_CLIENT_ID || !env.GOOGLE_CLIENT_SECRET ||
          !env.GOOGLE_REFRESH_TOKEN) {
        return json({ error: "Google Mail is not configured yet" }, 503, cors);
      }

      const accessToken = await getAccessToken(env);
      const from = env.MAIL_FROM || DEFAULT_FROM;
      const raw = base64Url(buildMimeMessage({
        to: input.to,
        subject: input.subject,
        text: input.text,
        html: input.html,
      }, from));

      const response = await fetch(
        "https://gmail.googleapis.com/gmail/v1/users/me/messages/send",
        {
          method: "POST",
          headers: {
            authorization: `Bearer ${accessToken}`,
            "content-type": "application/json",
          },
          body: JSON.stringify({ raw }),
        },
      );

      if (!response.ok) {
        // Do not return Google's raw error details to public callers.
        return json({ error: "Google rejected the email request" }, 502, cors);
      }

      const result = await response.json() as { id?: string };
      return json({ ok: true, messageId: result.id || null }, 200, cors);
    } catch {
      return json({ error: "Email delivery failed" }, 502, cors);
    }
  },
};

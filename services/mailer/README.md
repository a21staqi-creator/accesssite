# ACCESS Google Mail Worker

This Worker sends transactional email through the Gmail API. It is intentionally separate from the Vite frontend so Google credentials never enter browser code.

## Required Cloudflare Worker secrets

Set these with `wrangler secret put NAME` or in Cloudflare Dashboard → Workers & Pages → accesssite-mailer → Settings → Variables and Secrets:

- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`
- `GOOGLE_REFRESH_TOKEN`
- `MAIL_API_KEY` — generate a long random value; keep it only in the trusted backend, never in React/browser code.

Non-secret variables are in `wrangler.toml`:

- `MAIL_FROM=access.norepl@gmail.com`
- `ALLOWED_ORIGINS=https://access.ts256.ir`

## Google OAuth setup

1. In Google Cloud Console, create/select a project and enable **Gmail API**.
2. Configure the OAuth consent screen and create an OAuth 2.0 Client ID.
3. Obtain an offline refresh token with the scope `https://www.googleapis.com/auth/gmail.send`. Google OAuth Playground can be used with your own OAuth client; add `https://developers.google.com/oauthplayground` as its redirect URI if using that flow.
4. Store the client ID, client secret, and refresh token as Worker secrets. Never commit them to GitHub or send them in chat.
5. Deploy with `npx wrangler deploy`.

For a personal Gmail account, Google may show an unverified-app warning depending on the OAuth consent configuration. If the OAuth app remains in Testing mode, refresh tokens can expire; use an appropriate production consent configuration and follow Google's verification requirements.

## API

- `GET /health` — reports whether the required secrets are present; it does not expose them.
- `POST /send` — requires `x-access-mail-key` and JSON:

```json
{
  "to": "customer@example.com",
  "subject": "Welcome to ACCESS",
  "text": "Your plain-text message",
  "html": "<p>Your HTML message</p>"
}
```

The sender is fixed to `access.norepl@gmail.com` by default. Call this endpoint only from a trusted backend. Do not call it directly from the public browser.

## Important

This Worker provides the secure mail transport layer. It does not by itself implement user registration, password reset, or database persistence. Those flows must call this service from the main ACCESS API after their records and tokens are created securely.

import { normalizeDigits } from './formatters';

export function isValidEmail(email: string): boolean {
  const trimmed = email.trim();
  if (!trimmed || trimmed.length > 254) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

export function isValidIranPhone(phone: string): boolean {
  const normalized = normalizeDigits(phone).replace(/[\s\-()]/g, '');
  return /^(\+98|0098|98|0)?9\d{9}$/.test(normalized);
}

export function isValidDomainName(domain: string): boolean {
  const cleaned = domain.trim().toLowerCase();
  if (!cleaned || cleaned.length > 63) return false;
  return /^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$/.test(cleaned);
}

export function validatePasswordStrength(password: string): {
  valid: boolean;
  message?: string;
} {
  if (password.length < 8) {
    return { valid: false, message: 'رمز عبور باید حداقل ۸ کاراکتر باشد.' };
  }
  if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) {
    return {
      valid: false,
      message: 'رمز عبور باید شامل حداقل یک حرف انگلیسی و یک عدد باشد.',
    };
  }
  return { valid: true };
}

export function sanitizeExternalTelegramUrl(url: string): string {
  return url === 'https://t.me/Limoosp' ? url : 'https://t.me/Limoosp';
}

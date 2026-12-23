import crypto from 'node:crypto';
import type { DownloadTokenPayload, LicenseType, Locale } from './types';

export const DEFAULT_TOKEN_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

// Ephemeral per-process fallback so local previews never hardcode a secret literal.
let ephemeralFallbackSecret: string | null = null;

export function getDownloadTokenSecret(): string {
  const configured = process.env.DOWNLOAD_TOKEN_SECRET?.trim();
  if (configured && configured.length >= 16) {
    return configured;
  }
  if (!ephemeralFallbackSecret) {
    ephemeralFallbackSecret = crypto.randomBytes(32).toString('hex');
  }
  return ephemeralFallbackSecret;
}

export function hashEmail(email: string): string {
  return crypto.createHash('sha256').update(email.trim().toLowerCase()).digest('hex').slice(0, 24);
}

function base64UrlEncode(input: string): string {
  return Buffer.from(input, 'utf8').toString('base64url');
}

function base64UrlDecode(input: string): string {
  return Buffer.from(input, 'base64url').toString('utf8');
}

function sign(data: string, secret: string): string {
  return crypto.createHmac('sha256', secret).update(data).digest('base64url');
}

/**
 * Factory Pattern: creates and verifies tamper-proof HMAC-SHA256 download tokens
 * bound to order, product, license, buyer email hash, locale, and expiration timestamp.
 */
export function createDownloadToken(
  params: {
    orderId: string;
    productId: string;
    license: LicenseType;
    buyerEmail: string;
    locale: Locale;
    ttlSeconds?: number;
    nowSeconds?: number;
  },
  secret: string = getDownloadTokenSecret()
): string {
  const now = params.nowSeconds ?? Math.floor(Date.now() / 1000);
  const payload: DownloadTokenPayload = {
    orderId: params.orderId,
    productId: params.productId,
    license: params.license,
    buyerEmailHash: hashEmail(params.buyerEmail),
    locale: params.locale,
    exp: now + (params.ttlSeconds ?? DEFAULT_TOKEN_TTL_SECONDS),
  };

  const encoded = base64UrlEncode(JSON.stringify(payload));
  const signature = sign(encoded, secret);
  return `${encoded}.${signature}`;
}

export type VerifyTokenResult =
  | { valid: true; payload: DownloadTokenPayload }
  | { valid: false; reason: 'malformed' | 'invalid_signature' | 'expired' };

export function verifyDownloadToken(
  token: string,
  secret: string = getDownloadTokenSecret(),
  nowSeconds: number = Math.floor(Date.now() / 1000)
): VerifyTokenResult {
  if (!token || typeof token !== 'string') {
    return { valid: false, reason: 'malformed' };
  }

  const parts = token.split('.');
  if (parts.length !== 2 || !parts[0] || !parts[1]) {
    return { valid: false, reason: 'malformed' };
  }

  const [encodedPayload, providedSig] = parts;
  const expectedSig = sign(encodedPayload, secret);

  const providedBuf = Buffer.from(providedSig, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');

  if (
    providedBuf.length !== expectedBuf.length ||
    !crypto.timingSafeEqual(providedBuf, expectedBuf)
  ) {
    return { valid: false, reason: 'invalid_signature' };
  }

  try {
    const parsed = JSON.parse(base64UrlDecode(encodedPayload)) as Partial<DownloadTokenPayload>;
    if (
      typeof parsed.orderId !== 'string' ||
      typeof parsed.productId !== 'string' ||
      (parsed.license !== 'personal' && parsed.license !== 'commercial') ||
      typeof parsed.buyerEmailHash !== 'string' ||
      (parsed.locale !== 'en' && parsed.locale !== 'fr') ||
      typeof parsed.exp !== 'number'
    ) {
      return { valid: false, reason: 'malformed' };
    }

    if (parsed.exp <= nowSeconds) {
      return { valid: false, reason: 'expired' };
    }

    return {
      valid: true,
      payload: parsed as DownloadTokenPayload,
    };
  } catch {
    return { valid: false, reason: 'malformed' };
  }
}

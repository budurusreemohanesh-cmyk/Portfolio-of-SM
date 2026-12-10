/**
 * RFC 6238 TOTP (Time-Based One-Time Password) implementation.
 * 100% compatible with Google Authenticator, Microsoft Authenticator,
 * Apple Passwords, 1Password, Authy, etc.
 * Uses native Web Crypto API (crypto.subtle).
 */

const BASE32_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';

export function generateBase32Secret(length = 20): string {
  const randomBytes = new Uint8Array(length);
  window.crypto.getRandomValues(randomBytes);
  let secret = '';
  for (let i = 0; i < length; i++) {
    secret += BASE32_ALPHABET[randomBytes[i] % BASE32_ALPHABET.length];
  }
  return secret;
}

export function base32ToBytes(base32: string): Uint8Array {
  const cleanBase32 = base32.toUpperCase().replace(/=+$/, '').replace(/\s+/g, '');
  let bits = '';
  for (let i = 0; i < cleanBase32.length; i++) {
    const val = BASE32_ALPHABET.indexOf(cleanBase32.charAt(i));
    if (val === -1) continue;
    bits += val.toString(2).padStart(5, '0');
  }
  const bytes: number[] = [];
  for (let i = 0; i + 8 <= bits.length; i += 8) {
    bytes.push(parseInt(bits.substring(i, i + 8), 2));
  }
  return new Uint8Array(bytes);
}

export function generateOtpAuthUri(account: string, issuer: string, secret: string): string {
  const cleanIssuer = encodeURIComponent(issuer.trim());
  const cleanAccount = encodeURIComponent(account.trim());
  return `otpauth://totp/${cleanIssuer}:${cleanAccount}?secret=${secret}&issuer=${cleanIssuer}&algorithm=SHA1&digits=6&period=30`;
}

export async function generateTOTP(secret: string, timestamp: number = Date.now()): Promise<string> {
  const keyBytes = base32ToBytes(secret);
  const cryptoKey = await window.crypto.subtle.importKey(
    'raw',
    keyBytes as unknown as BufferSource,
    { name: 'HMAC', hash: 'SHA-1' },
    false,
    ['sign']
  );

  const step = 30;
  const counter = Math.floor(timestamp / 1000 / step);

  const buffer = new ArrayBuffer(8);
  const view = new DataView(buffer);
  view.setUint32(0, Math.floor(counter / 0x100000000));
  view.setUint32(4, counter >>> 0);

  const signature = await window.crypto.subtle.sign('HMAC', cryptoKey, buffer);
  const hmac = new Uint8Array(signature);
  const offset = hmac[hmac.length - 1] & 0x0f;
  const binary =
    ((hmac[offset] & 0x7f) << 24) |
    ((hmac[offset + 1] & 0xff) << 16) |
    ((hmac[offset + 2] & 0xff) << 8) |
    (hmac[offset + 3] & 0xff);

  const otp = (binary % 1000000).toString().padStart(6, '0');
  return otp;
}

export async function verifyTOTP(token: string, secret: string, windowSteps = 1): Promise<boolean> {
  const cleanToken = token.replace(/\s+/g, '').trim();
  if (cleanToken.length !== 6 || !/^\d{6}$/.test(cleanToken)) {
    return false;
  }

  const now = Date.now();
  const stepMs = 30 * 1000;

  for (let offset = -windowSteps; offset <= windowSteps; offset++) {
    const candidateTimestamp = now + offset * stepMs;
    const expected = await generateTOTP(secret, candidateTimestamp);
    if (expected === cleanToken) {
      return true;
    }
  }

  return false;
}

export function generateBackupCodes(count = 8): string[] {
  const chars = '0123456789ABCDEF';
  const codes: string[] = [];
  for (let i = 0; i < count; i++) {
    let part1 = '';
    let part2 = '';
    const bytes = new Uint8Array(8);
    window.crypto.getRandomValues(bytes);
    for (let j = 0; j < 4; j++) part1 += chars[bytes[j] % chars.length];
    for (let j = 4; j < 8; j++) part2 += chars[bytes[j] % chars.length];
    codes.push(`${part1}-${part2}`);
  }
  return codes;
}

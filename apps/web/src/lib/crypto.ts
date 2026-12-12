import { scryptAsync } from '@noble/hashes/scrypt.js';

/** scrypt parameters for the app lock and encrypted exports. */
export const KDF = { name: 'scrypt', N: 2 ** 16, r: 8, p: 1, dkLen: 32 } as const;

export interface KdfParams {
  N: number;
  r: number;
  p: number;
  salt: string;
}

export interface Sealed {
  iv: string;
  ct: string;
}

export const toB64 = (b: Uint8Array): string => {
  let s = '';
  for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode(...b.subarray(i, i + 0x8000));
  return btoa(s);
};

export const fromB64 = (s: string): Uint8Array<ArrayBuffer> => {
  const bin = atob(s);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
};

export const randomBytes = (n: number): Uint8Array<ArrayBuffer> => crypto.getRandomValues(new Uint8Array(n));

/** Derive an AES-256-GCM key from a passphrase. */
export async function deriveKey(passphrase: string, params: KdfParams, onProgress?: (p: number) => void): Promise<CryptoKey> {
  const raw = await scryptAsync(new TextEncoder().encode(passphrase.normalize('NFKC')), fromB64(params.salt), {
    N: params.N,
    r: params.r,
    p: params.p,
    dkLen: KDF.dkLen,
    ...(onProgress ? { onProgress } : {}),
  });
  const key = await crypto.subtle.importKey('raw', new Uint8Array(raw), { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']);
  raw.fill(0);
  return key;
}

export function newKdfParams(): KdfParams {
  return { N: KDF.N, r: KDF.r, p: KDF.p, salt: toB64(randomBytes(16)) };
}

export async function seal(key: CryptoKey, plaintext: string, aad?: string): Promise<Sealed> {
  const iv = randomBytes(12);
  const ct = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv, ...(aad ? { additionalData: new TextEncoder().encode(aad) } : {}) },
    key,
    new TextEncoder().encode(plaintext),
  );
  return { iv: toB64(iv), ct: toB64(new Uint8Array(ct)) };
}

/** Throws when the key is wrong or the data was altered. */
export async function open(key: CryptoKey, sealed: Sealed, aad?: string): Promise<string> {
  const pt = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: fromB64(sealed.iv), ...(aad ? { additionalData: new TextEncoder().encode(aad) } : {}) },
    key,
    fromB64(sealed.ct),
  );
  return new TextDecoder().decode(pt);
}

/** Rough passphrase strength for the meter, 0 to 4. Length matters most. */
export function passphraseScore(p: string): number {
  if (p.length < 8) return 0;
  const classes = [/[a-z]/, /[A-Z]/, /\d/, /[^A-Za-z0-9]/].filter((r) => r.test(p)).length;
  const words = p.trim().split(/\s+/).length;
  let score = p.length >= 12 ? 2 : 1;
  if (p.length >= 16 || words >= 4) score++;
  if (classes >= 3) score++;
  return Math.min(4, score);
}

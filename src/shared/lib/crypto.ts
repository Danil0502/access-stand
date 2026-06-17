// lib/crypto.ts
const encoder = new TextEncoder();
const decoder = new TextDecoder();

const rawSecret =
  process.env.COOKIE_SECRET ?? '29275fa0575ce6531646d089efda30ae7b88d12b0964162b94b7e2c42b69812c';
if (!rawSecret) {
  throw new Error('COOKIE_SECRET is not set');
}
const secretBytes = Uint8Array.from(rawSecret.match(/.{1,2}/g)!.map((b) => parseInt(b, 16)));

let keyPromise: Promise<CryptoKey> | null = null;
function getKey() {
  if (!keyPromise) {
    keyPromise = crypto.subtle.importKey('raw', secretBytes, { name: 'AES-GCM' }, false, [
      'encrypt',
      'decrypt',
    ]);
  }
  return keyPromise;
}

export async function encrypt(data: object): Promise<string> {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const json = JSON.stringify(data);
  const encoded = encoder.encode(json);

  const key = await getKey();
  const ciphertext = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, encoded);

  // объединяем iv и данные
  const buff = new Uint8Array(iv.length + ciphertext.byteLength);
  buff.set(iv);
  buff.set(new Uint8Array(ciphertext), iv.length);

  return btoa(String.fromCharCode(...buff));
}

export async function decrypt(token: string): Promise<any | null> {
  try {
    const bytes = Uint8Array.from(atob(token), (c) => c.charCodeAt(0));
    const iv = bytes.slice(0, 12);
    const data = bytes.slice(12);

    const key = await getKey();
    const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, data);

    return JSON.parse(decoder.decode(plain));
  } catch {
    return null;
  }
}

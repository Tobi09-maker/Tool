const encoder = new TextEncoder()

function toBase64(bytes) {
  return btoa(String.fromCharCode(...new Uint8Array(bytes)))
}

export async function hashPassword(password) {
  if (!globalThis.crypto?.subtle) throw new Error('Secure password hashing is unavailable in this browser.')
  const salt = crypto.getRandomValues(new Uint8Array(16))
  const key = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits'])
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt, iterations: 310000, hash: 'SHA-256' }, key, 256)
  return { passwordSalt: toBase64(salt), passwordHash: toBase64(bits) }
}


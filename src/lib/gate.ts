export const GATE_COOKIE = "strans_preview";

const SECRET = "s-trans-gate-2026";
const PAYLOAD = "s-trans-preview";

function bytesToBase64(bytes: Uint8Array) {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

export async function gateToken() {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(SECRET),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(PAYLOAD));
  return bytesToBase64(new Uint8Array(signature));
}

export async function isValidGateToken(token: string | undefined) {
  if (!token) return false;
  const expected = await gateToken();
  if (token.length !== expected.length) return false;
  let mismatch = 0;
  for (let index = 0; index < expected.length; index += 1) {
    mismatch |= token.charCodeAt(index) ^ expected.charCodeAt(index);
  }
  return mismatch === 0;
}

export function safeNextPath(value: string | undefined) {
  if (!value || !value.startsWith("/") || value.startsWith("//") || value.startsWith("/zugang") || value.startsWith("/api")) {
    return "/de";
  }
  if (value === "/") return "/de";
  return value;
}

/**
 * Minimal staff login for the coordinator dashboard (HTTP Basic auth over HTTPS).
 * Credentials come from server env vars CARESHORE_ADMIN_USER and CARESHORE_ADMIN_PASSWORD.
 * Enough for a one- or two-person team; move to Supabase Auth with MFA when staff grows.
 */
export function staffCredentialsConfigured(env: NodeJS.ProcessEnv = process.env): boolean {
  return Boolean(env.CARESHORE_ADMIN_USER && env.CARESHORE_ADMIN_PASSWORD && env.CARESHORE_ADMIN_PASSWORD.length >= 12);
}

function safeEqual(a: string, b: string): boolean {
  let diff = a.length ^ b.length;
  for (let i = 0; i < Math.max(a.length, b.length); i++) diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return diff === 0;
}

/** Returns the staff user name if the Authorization header is valid, otherwise null. */
export function checkStaffAuth(header: string | null, env: NodeJS.ProcessEnv = process.env): string | null {
  if (!staffCredentialsConfigured(env) || !header?.startsWith("Basic ")) return null;
  let decoded: string;
  try {
    decoded = atob(header.slice(6).trim());
  } catch {
    return null;
  }
  const i = decoded.indexOf(":");
  if (i < 0) return null;
  const user = decoded.slice(0, i);
  const pass = decoded.slice(i + 1);
  const ok = safeEqual(user, env.CARESHORE_ADMIN_USER!) && safeEqual(pass, env.CARESHORE_ADMIN_PASSWORD!);
  return ok ? user : null;
}

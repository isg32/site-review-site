import { createNeonAuth, type NeonAuth } from "@neondatabase/auth/next/server";

let cached: NeonAuth | undefined;

// Lazily constructed so importing this module (e.g. during `next build`'s
// route/page data collection) never requires the env vars to be present —
// only calling getAuth() at request time does.
export function getAuth(): NeonAuth {
  if (!cached) {
    cached = createNeonAuth({
      baseUrl: process.env.NEON_AUTH_BASE_URL!,
      cookies: {
        secret: process.env.NEON_AUTH_COOKIE_SECRET!,
      },
    });
  }
  return cached;
}

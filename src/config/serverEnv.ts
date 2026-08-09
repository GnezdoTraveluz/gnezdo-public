import 'server-only';
/**
 * Server-only environment reader. `server-only` is enforced by Next.js at
 * build time — importing this module from a client component throws.
 *
 * Use this for env vars that should never leak to the browser bundle and
 * that are read at runtime (vs. baked at build via `NEXT_PUBLIC_*`).
 */
export const getServerEnv = () => ({
    // API_INTERNAL_URL is what RSC uses to reach the backend. Defaults to
    // NEXT_PUBLIC_REST_URL when not set; override in the docker network
    // to point at the backend service hostname (e.g. http://backend-v1:3000/api/v1)
    // to avoid public-TLS round-trips.
    // `||` (not `??`) so an empty var falls back rather than reaching the
    // REST client as `''` and crashing module evaluation.
    API_INTERNAL_URL: process.env.API_INTERNAL_URL || process.env.NEXT_PUBLIC_REST_URL || '',
    NODE_ENV: process.env.NODE_ENV ?? 'development'
});

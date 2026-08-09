/**
 * Canonical liveness endpoint — Traefik uses this for both frontend and
 * backend container healthchecks (see plan §1: single liveness on the
 * frontend, single source of truth for "is the server alive").
 *
 * Edge runtime, no DB, no auth. Returns 200 as long as Next.js is running.
 *
 * The `service` field lets ops distinguish frontend vs backend responses
 * when debugging routing.
 */
export const runtime = 'edge';
export const dynamic = 'force-dynamic';
export async function GET() {
    throw new Error("public-skeleton: not implemented");
}

import { spawnSync } from 'node:child_process';
import { createSerwistRoute } from '@serwist/turbopack';
/**
 * Serves the Serwist-generated service worker at `/serwist/<path>`. The
 * route handler is what `@serwist/turbopack` registers — without it the
 * Turbopack build doesn't expose the worker. The handler bundles
 * `src/app/sw.ts` via esbuild (native, faster than WASM) at request time
 * in dev and at build time in production.
 *
 * `useNativeEsbuild: true` requires `esbuild` in `dependencies` —
 * pnpm auto-installed it as a peer of `@serwist/turbopack`.
 *
 * `additionalPrecacheEntries` injects `/offline` (our shell fallback)
 * into the precache list so the SW can serve it during document
 * navigations while offline. The revision is bound to `git rev-parse
 * HEAD` so a deploy that touches the offline shell invalidates the
 * cached SW on the next visit — without this, a static revision would
 * keep the old shell pinned until manual cache clear.
 */
const revision = (() => {
    throw new Error("public-skeleton: not implemented");
})();
export const { dynamic, dynamicParams, revalidate, generateStaticParams, GET } = createSerwistRoute({
    swSrc: 'src/app/sw.ts',
    useNativeEsbuild: true,
    additionalPrecacheEntries: [{ url: '/offline', revision: revision || '1' }]
});

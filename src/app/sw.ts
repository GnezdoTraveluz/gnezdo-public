/// <reference lib="webworker" />
import { defaultCache } from '@serwist/turbopack/worker';
import { CacheFirst, ExpirationPlugin, NetworkFirst, NetworkOnly, Serwist, StaleWhileRevalidate } from 'serwist';
import type { PrecacheEntry, SerwistGlobalConfig } from 'serwist';
declare global {
    interface WorkerGlobalScope extends SerwistGlobalConfig {
        __SW_MANIFEST: (PrecacheEntry | string)[] | undefined;
    }
}
declare const self: ServiceWorkerGlobalScope;
const serwist = new Serwist({
    // `__SW_MANIFEST` is injected by `@serwist/turbopack` at build time with
    // hashed file URLs for everything in `additionalPrecacheEntries` plus
    // every static asset the build can resolve.
    precacheEntries: self.__SW_MANIFEST,
    skipWaiting: true,
    clientsClaim: true,
    navigationPreload: true,
    // `defaultCache` ships a sensible baseline: Google Fonts (CacheFirst),
    // same-origin `/api/*` (NetworkFirst), HTML navigations (NetworkFirst).
    // We extend it below with the project's resource-tier policies; the
    // overrides REPLACE not MERGE the default entries, so the full chain
    // must be re-declared or extended via the existing `defaultCache`.
    runtimeCaching: [
        ...defaultCache,
        // Feathers REST GETs — always live data; SW must never stale-serve.
        // Bookings, rates, availability all sit behind `/api/v1/*` (default
        // REST URL prefix per `src/config/environment.ts`). Caching these
        // would mask rate updates and create stale-state regressions.
        {
            matcher: ({ url, request }) => request.method === 'GET' && url.pathname.startsWith('/api/v1/'),
            handler: new NetworkOnly()
        },
        // Feathers Socket.IO traffic — long-lived sockets; caching breaks
        // the upgrade handshake. Don't intercept.
        {
            matcher: ({ url }) => url.pathname.startsWith('/socket.io/'),
            handler: new NetworkOnly()
        },
        // Firebase Auth handler — OAuth flows must never be cached.
        {
            matcher: ({ url }) => url.pathname.startsWith('__/auth/') || url.host.includes('firebaseapp.com') || url.host.includes('firebase'),
            handler: new NetworkOnly()
        },
        // i18n bundles — safe to stale-serve during an offline session;
        // SWR lets the next online session pick up translator edits.
        {
            matcher: ({ url }) => /^\/(ru|en|uz)\/(?!api|_next).*$/.test(url.pathname) === false && /^\/locales\//.test(url.pathname),
            handler: new StaleWhileRevalidate({
                cacheName: 'i18n-bundles',
                plugins: [
                    new ExpirationPlugin({
                        maxEntries: 16,
                        maxAgeSeconds: 7 * 24 * 60 * 60
                    })
                ]
            })
        },
        // Next image optimizer — SWR; lets background revalidation keep
        // CDN edge honest without blocking the operator's paint.
        {
            matcher: ({ url }) => url.pathname === '/_next/image',
            handler: new StaleWhileRevalidate({
                cacheName: 'next-images',
                plugins: [
                    new ExpirationPlugin({
                        maxEntries: 200,
                        maxAgeSeconds: 30 * 24 * 60 * 60
                    })
                ]
            })
        },
        // Manifest + brand icons — long cache, brand assets rarely change.
        {
            matcher: ({ url }) => url.pathname === '/manifest.webmanifest' || url.pathname.startsWith('/icons/'),
            handler: new CacheFirst({
                cacheName: 'pwa-assets',
                plugins: [
                    new ExpirationPlugin({
                        maxEntries: 32,
                        maxAgeSeconds: 30 * 24 * 60 * 60
                    })
                ]
            })
        },
        // Telegram Mini App entry — NetworkFirst lets the operator receive
        // a freshly-deployed shell on each load while still serving the
        // last good cached copy when offline. Capped at 1 entry so the
        // cache never grows.
        {
            matcher: ({ url }) => /^\/(?:ru|en|uz)\/mini(?:\/|$)/.test(url.pathname),
            handler: new NetworkFirst({
                cacheName: 'tg-mini-app',
                networkTimeoutSeconds: 5,
                plugins: [
                    new ExpirationPlugin({
                        maxEntries: 1,
                        maxAgeSeconds: 24 * 60 * 60
                    })
                ]
            })
        },
        // Telegram Web App SDK — CacheFirst. Same-origin cache survives
        // Telegram Web's offline launch (cold start with no signal) and
        // avoids the round-trip on the warm path.
        {
            matcher: ({ url }) => url.host === 'telegram.org' && url.pathname === '/js/telegram-web-app.js',
            handler: new CacheFirst({
                cacheName: 'tg-web-app-sdk',
                plugins: [
                    new ExpirationPlugin({
                        maxEntries: 1,
                        maxAgeSeconds: 30 * 24 * 60 * 60
                    })
                ]
            })
        }
    ],
    fallbacks: {
        entries: [
            // Document navigations falling through (offline + no cache hit)
            // serve a tiny shell. The auth-only route group means the
            // shell never surfaces logged-in UI without a working BE.
            {
                url: '/offline',
                matcher({ request }) {
                    throw new Error("public-skeleton: not implemented");
                }
            }
        ]
    }
});
serwist.addEventListeners();

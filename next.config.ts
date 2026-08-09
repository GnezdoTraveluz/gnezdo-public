import { withSerwist } from '@serwist/turbopack';
import createNextIntlPlugin from 'next-intl/plugin';
import type { NextConfig } from 'next';
const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');
const cspCommon = [
    "default-src 'self'",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com data:",
    "img-src 'self' data: blob: https: https://*.googleusercontent.com https://lh3.googleusercontent.com https://*.tile.openstreetmap.org https://tile.openstreetmap.org https://*.openstreetmap.fr https://*.r2.cloudflarestorage.com https://unpkg.com",
    "connect-src 'self' https://*.example.com wss://*.example.com https://*.firebaseio.com https://*.googleapis.com https://apis.google.com https://accounts.google.com https://www.gstatic.com https://*.googleusercontent.com https://*.firebaseapp.com https://*.r2.cloudflarestorage.com https://images.unsplash.com https://static.cloudflareinsights.com https://*.tile.openstreetmap.org https://unpkg.com https://web.telegram.org",
    "frame-src 'self' https://*.firebaseapp.com https://*.firebaseio.com https://app.channex.io https://staging.channex.io https://*.channex.io https://web.telegram.org https://telegram.org",
    "worker-src 'self'",
    "manifest-src 'self'",
    "base-uri 'self'",
    "form-action 'self'"
];
const securityHeaders = [
    { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
    { key: 'X-Content-Type-Options', value: 'nosniff' },
    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
    {
        key: 'Permissions-Policy',
        value: 'camera=(), microphone=(), geolocation=(self), interest-cohort=(), clipboard-write=(self "https://app.channex.io" "https://staging.channex.io" "https://*.channex.io"), clipboard-read=(self "https://app.channex.io" "https://staging.channex.io" "https://*.channex.io")'
    },
    { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
    {
        key: 'Content-Security-Policy',
        value: [
            ...cspCommon,
            "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://*.firebaseio.com https://*.googleapis.com https://apis.google.com https://accounts.google.com https://www.gstatic.com https://static.cloudflareinsights.com https://telegram.org",
            "frame-ancestors 'self'"
        ].join('; ')
    }
];
const miniSecurityHeaders = [
    { key: 'X-Content-Type-Options', value: 'nosniff' },
    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
    {
        key: 'Permissions-Policy',
        value: 'camera=(), microphone=(), geolocation=(self), interest-cohort=(), clipboard-write=(self "https://app.channex.io" "https://staging.channex.io" "https://*.channex.io"), clipboard-read=(self "https://app.channex.io" "https://staging.channex.io" "https://*.channex.io")'
    },
    { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
    {
        key: 'Content-Security-Policy',
        value: [
            ...cspCommon,
            "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://*.firebaseio.com https://*.googleapis.com https://apis.google.com https://accounts.google.com https://www.gstatic.com https://static.cloudflareinsights.com https://telegram.org",
            "frame-ancestors 'self' https://web.telegram.org https://telegram.org"
        ].join('; ')
    }
];
const nextConfig: NextConfig = {
    // `next dev` blocks cross-origin HMR / asset requests by default.
    // ngrok, cloudflared, and any other HTTPS reverse proxy feeding
    // `localhost:3000` need their public host listed here or the
    // bootstrap console gets the "Blocked cross-origin request" warning
    // and asset requests 400. Prod builds ignore this field.
    allowedDevOrigins: (() => {
        throw new Error("public-skeleton: not implemented");
    })(),
    experimental: {
        serverActions: {
            bodySizeLimit: '20mb',
            // Server Actions default-deny cross-origin fetches. Without this,
            // `exchangeTelegramInitData` calling `fetch('http://localhost:3030/api/v1/...')`
            // from a Server Action context gets a silent opaque rejection —
            // bootstraps hang on "Загружаем панель..." with no UI feedback.
            // Production deployments override via env.
            allowedOrigins: [
                'http://localhost:3030',
                'https://*.ngrok-free.app',
                'https://*.ngrok.io',
                'https://*.trycloudflare.com',
                '<tunnel>.ngrok-free.app',
                '<tunnel>.ngrok-free.app',
                'https://web.telegram.org',
                'https://telegram.org'
            ]
        },
        proxyClientMaxBodySize: '20mb'
    },
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: '<account-id>.r2.cloudflarestorage.com'
            },
            {
                protocol: 'https',
                hostname: 'rb.gy'
            },
            {
                protocol: 'https',
                hostname: 'images.unsplash.com'
            },
            {
                protocol: 'https',
                hostname: 'lh3.googleusercontent.com'
            },
            {
                protocol: 'https',
                hostname: 'firebasestorage.googleapis.com'
            }
        ]
    },
    async headers() {
        throw new Error("public-skeleton: not implemented");
    }
};
const wrapped = withNextIntl(withSerwist(nextConfig));
export default wrapped;

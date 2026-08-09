import type { Metadata, Viewport } from 'next';
import './globals.css';
/**
 * Default origin for absolute URLs in metadata (OG, Twitter, alternates).
 * Override at build time by setting NEXT_PUBLIC_SOCKET_URL in the deploy env
 * so social-share cards and hreflang tags resolve to the right domain.
 * `||` (not `??`) so an empty env var falls back instead of crashing
 * `new URL('')` at module-evaluation time.
 */
const APP_URL = process.env.NEXT_PUBLIC_SOCKET_URL || 'https://app.example.com';
const TITLE = {
    default: 'Gnezdo — Short-Stay Property Management',
    template: '%s · Gnezdo'
};
const DESCRIPTION = 'Gnezdo is a unified operations console for short-stay property managers: listings, bookings, channel sync, guest messaging, and revenue — all in one place.';
const KEYWORDS = ['short-stay', 'vacation rental', 'property management', 'channel manager', 'booking engine', 'PMS', 'apartment management'];
export const metadata: Metadata = {
    metadataBase: new URL(APP_URL),
    title: TITLE,
    description: DESCRIPTION,
    applicationName: 'Gnezdo',
    keywords: KEYWORDS,
    authors: [{ name: 'Gnezdo' }],
    creator: 'Gnezdo',
    publisher: 'Gnezdo',
    category: 'Business',
    formatDetection: {
        email: false,
        telephone: false,
        address: false
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1,
            'max-video-preview': -1
        }
    },
    openGraph: {
        type: 'website',
        siteName: 'Gnezdo',
        title: TITLE.default,
        description: DESCRIPTION,
        url: APP_URL,
        locale: 'en_US',
        alternateLocale: ['ru_RU', 'uz_UZ'],
        images: [
            {
                url: '/logo.jpg',
                width: 1200,
                height: 630,
                alt: 'Gnezdo — Short-Stay Property Management',
                type: 'image/jpeg'
            }
        ]
    },
    twitter: {
        card: 'summary_large_image',
        title: TITLE.default,
        description: DESCRIPTION,
        images: [
            {
                url: '/logo.jpg',
                alt: 'Gnezdo — Short-Stay Property Management'
            }
        ]
    },
    alternates: {
        canonical: APP_URL,
        languages: {
            ru: `${APP_URL}/ru`,
            en: `${APP_URL}/en`,
            uz: `${APP_URL}/uz`,
            'x-default': APP_URL
        }
    },
    icons: {
        icon: [
            { url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
            { url: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' }
        ],
        apple: [{ url: '/icons/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }]
    },
    // Link the manifest Next generates from `src/app/manifest.ts`. Adding it
    // here means the manifest is auto-discovered by Lighthouse + Android
    // install prompts without a manual `<link rel="manifest">` in the layout.
    manifest: '/manifest.webmanifest',
    // iOS-specific PWA hints — Next's Metadata types don't expose
    // `apple-mobile-web-app-*` directly, but it serialises any custom
    // string field into the equivalent `<meta>` tag.
    other: {
        'mobile-web-app-capable': 'yes',
        'apple-mobile-web-app-capable': 'yes',
        'apple-mobile-web-app-title': 'Gnezdo',
        'application-name': 'Gnezdo'
    }
};
export const viewport: Viewport = {
    // Brand hex (`--background` in globals.css:14). Replaces the legacy
    // `#ffffff` / `#0a0a0a` literals so the address-bar tint and PWA
    // splash match the body canvas. `prefers-color-scheme: dark` mirrors
    // `--foreground` (`#2B3A2B`) for parity even though no `.dark`
    // override ships today.
    themeColor: [
        { media: '(prefers-color-scheme: light)', color: '#F7F4EE' },
        { media: '(prefers-color-scheme: dark)', color: '#2B3A2B' }
    ],
    width: 'device-width',
    initialScale: 1,
    // `maximum-scale=1` (without `user-scalable=no`) suppresses the
    // iOS Safari auto-zoom that fires when an input is autofocused
    // or tapped, while still allowing the user to pinch-zoom the
    // page manually. The earlier CSS approach (bumping the focused
    // input's font-size to 16px in globals.css) was reverted — it
    // didn't address the underlying viewport behaviour and would
    // have broken the design's 14px mobile input density.
    maximumScale: 1,
    colorScheme: 'light dark',
    // `viewportFit: 'cover'` extends the layout under the iOS safe-area
    // insets on Telegram Web (mobile Safari hosts Telegram Web in PWA
    // mode and clips content under the home indicator without this).
    // The 11 existing call sites already use `max()` / `calc()` with
    // `env(safe-area-inset-*)` to keep layouts safe — see
    // `BottomNav.tsx:77`, `QuickActionsFab.tsx:50`, `AuthShell.tsx:53`,
    // `(home)/layout.tsx:67`.
    viewportFit: 'cover'
};
export default function RootLayout({ children }: Readonly<{
    children: React.ReactNode;
}>) {
    throw new Error("public-skeleton: not implemented");
}

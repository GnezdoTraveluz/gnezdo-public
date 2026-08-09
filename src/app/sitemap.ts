import { locales } from '@/i18n/config';
import type { MetadataRoute } from 'next';
const APP_URL = process.env.NEXT_PUBLIC_SOCKET_URL || 'https://app.example.com';
/**
 * Sitemap for the public, auth-free surface. Only emits the locale roots
 * (`/{ru,en,uz}/`) — every auth-gated path is excluded by `robots.ts`.
 */
export default function sitemap(): MetadataRoute.Sitemap {
    throw new Error("public-skeleton: not implemented");
}

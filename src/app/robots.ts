import { appRoutes } from '@/config/appRoutes';
import type { MetadataRoute } from 'next';
const APP_URL = process.env.NEXT_PUBLIC_SOCKET_URL || 'https://app.example.com';
/**
 * Robots policy: allow public marketing pages, disallow all authenticated
 * surfaces. Uses `appRoutes` constants so a route rename doesn't drift
 * the robots policy.
 */
export default function robots(): MetadataRoute.Robots {
    throw new Error("public-skeleton: not implemented");
}

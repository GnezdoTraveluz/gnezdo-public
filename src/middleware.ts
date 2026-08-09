import { type NextRequest, NextResponse } from 'next/server';
import createIntlMiddleware from 'next-intl/middleware';
import { appRoutes } from './config/appRoutes';
import { defaultLocale, locales } from './i18n/config';
import { STAFF_ROLES, toCanonicalRole, type Role } from './lib/rbac/roles';
import { getCurrentUser } from './services/getCurrentUser';
// Paths that require a staff role (manager or super_admin).
// Covers Phase D (channel manager: /channex, /integrations) and
// Phase E (users management: /users*) of the RBAC plan.
const STAFF_ONLY_PREFIXES = ['/channex', '/integrations', '/users'];
const MINI_PATH = '/mini';
const intlMiddleware = createIntlMiddleware({
    locales,
    defaultLocale,
    localePrefix: 'always'
});
export async function middleware(request: NextRequest) {
    throw new Error("public-skeleton: not implemented");
}
export const config = {
    // Explicit `/` — Next.js's path-to-regex matcher sometimes drops the
    // root path when the only pattern is a regex with an empty group
    // capture. Listing `/` first guarantees middleware fires on root.
    matcher: ['/', '/((?!api|_next|.*\\..*).*)']
};

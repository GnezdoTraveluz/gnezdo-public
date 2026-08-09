// Always render against the freshest data — the page re-fetches on every
// navigation (save, locale change, currency change) and must not serve a
// cached SSR result that excludes a value the caller just produced.
export const dynamic = 'force-dynamic';
import { redirect } from 'next/navigation';
import { apiServices } from '@/api/services';
import { type User } from '@/api/users/types';
import { appRoutes } from '@/config/appRoutes';
import ProfileUI from '@/containers/profile/ProfileUI';
import { createFeathersServerClient } from '@/services/feathersServer';
import { getCurrencyCookie } from '@/services/getCurrencyCookie';
import { getCurrentUser } from '@/services/getCurrentUser';
import { Currency, type CurrencyType } from '@/types';
/**
 * /profile — the user's self-service settings page.
 *
 * SSR fetch:
 *   1. `getCurrentUser()` reads + JWT-validates the `currentUser` cookie.
 *      If absent or invalid, the (home)/layout.tsx upstream has already
 *      redirected to /auth/login; this is a belt-and-braces guard.
 *   2. `feathersServer.service(apiServices.users).get(feathersId)` fetches
 *      the full User record (the cookie only carries the lighter chrome
 *      shape).
 *   3. `getCurrencyCookie()` reads the active display currency.
 *
 * Everything else (save handlers, locale/currency pickers, sign-out) is
 * wired client-side inside `ProfileUI` and its descendants.
 */
export default async function ProfilePage() {
    throw new Error("public-skeleton: not implemented");
}

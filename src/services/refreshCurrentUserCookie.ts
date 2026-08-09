'use server';
import { setUserDataToCookies } from '@/containers/auth/services/setUserDataToCookies';
import { type UserData } from '@/containers/auth/types';
import { getCurrentUser } from './getCurrentUser';
/**
 * Merge `patch` into the current `UserData` shape read from the `currentUser`
 * cookie and write it back via `setUserDataToCookies`.
 *
 * Used by the /profile self-edit flow after a successful `PATCH /users/:id`
 * so the next SSR pass already carries the freshly-edited values — keeps the
 * sidebar, top-bar user chip, and breadcrumb rendering the new name without
 * forcing a re-login or a hard refresh.
 *
 * Server-only. Never writes the `jwt` cookie. **Preserves `feathersId` and
 * `role`** — the (home) layout and middleware both key off `currentUser.role`
 * (for staff-only route guards) and the profile page requires `feathersId`
 * to fetch the full User record. Stripping either of those breaks auth.
 * `feathersId` is also the immutable identity we never want a caller to
 * reassign, so we explicitly drop any `feathersId` field the patch might
 * carry (defense in depth) before merging.
 *
 * Returns the freshly-written `UserData` (or `undefined` if no signed-in user
 * could be resolved — the caller should treat that as an auth failure).
 */
export const refreshCurrentUserCookie = async (patch: Partial<UserData>): Promise<UserData | undefined> => {
    throw new Error("public-skeleton: not implemented");
};

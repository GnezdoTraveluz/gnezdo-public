'use server';
import { isRedirectError } from 'next/dist/client/components/redirect-error';
import { type Property } from '@/api/properties/types';
import { apiServices } from '@/api/services';
import { createFeathersServerClient } from '@/services/feathersServer';
/**
 * Server-side fetch of the operator's property list for the sidebar
 * switcher. Uses `createFeathersServerClient` — the canonical SSR
 * Feathers client — so the JWT in the httpOnly cookie drives the BE
 * auth roundtrip and the same Role/owner scoping rules the rest of the
 * app uses apply here too.
 *
 * Errors fall into two buckets:
 *   - `NEXT_REDIRECT` from `clearAuthAndRedirect` (raised by
 *     `createFeathersServerClient` on JWT signature / expiry failure) —
 *     re-thrown so the user is sent to login. Stale cookies are a
 *     re-login problem, not a switcher problem.
 *   - Any other error (network blip, malformed body, etc.) — logged
 *     and degraded to an empty list. The switcher simply doesn't
 *     render, the rest of the app keeps working.
 */
export const fetchPropertiesForSwitcher = async (args: {
    role: string;
    feathersId?: string | null;
}): Promise<Property[]> => {
    throw new Error("public-skeleton: not implemented");
};

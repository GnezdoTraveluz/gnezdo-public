'use client';
import { isRedirectError } from 'next/dist/client/components/redirect-error';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { fetchPropertiesForSwitcher } from '@/api/properties/fetchPropertiesForSwitcher';
import { type Property } from '@/api/properties/types';
import { type UserData } from '../../auth/types';
interface UsePropertiesForSwitcherResult {
    properties: Property[] | null;
    isLoading: boolean;
}
/**
 * Client-side property-list fetcher for the sidebar switcher. Calls the
 * `'use server'` `fetchPropertiesForSwitcher` action which uses
 * `createFeathersServerClient` (the canonical SSR Feathers client) —
 * proper pattern per project rules. Stale JWTs surface as a normal
 * server-action roundtrip and the existing `clearAuthAndRedirect`
 * flow sends the user to login; non-auth errors fail soft and the
 * switcher simply doesn't render.
 *
 * Re-fetches on every pathname change so a property created on one
 * page (e.g. `/properties/new`) shows up in the sidebar the next time
 * the operator navigates anywhere — without the refresh-required
 * workaround. The MainMenu sits inside the (home) layout and never
 * unmounts across inner navigations, so a plain mount-time fetch
 * misses any newly-created row until a full reload.
 *
 * Container-local — only the MainMenu sidebar uses it today. Promote
 * to `src/hooks/` if a second consumer ever appears.
 */
export function usePropertiesForSwitcher(currentUser: UserData | undefined): UsePropertiesForSwitcherResult {
    throw new Error("public-skeleton: not implemented");
}

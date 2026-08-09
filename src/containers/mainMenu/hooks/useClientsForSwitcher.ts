'use client';
import { useMemo } from 'react';
import { type UserData } from '@/containers/auth/types';
import { useUsers } from '@/hooks/useUsers';
interface UseClientsForSwitcherResult {
    users: {
        _id: string;
        firstName: string;
        lastName: string;
        email: string;
    }[];
    isLoading: boolean;
}
/**
 * Client list for the sidebar switcher. Thin wrapper over the shared
 * `useUsers({ role: 'client' })` hook — live socket-driven, so the
 * dropdown stays in sync if a client is created / deactivated while the
 * sidebar is mounted. Reuses the same hook the properties/users pages
 * already consume; no second `feathersClient` subscription.
 *
 * Container-local — only the MainMenu sidebar uses it today. Promote
 * to `src/hooks/` if a second consumer appears (mirror of the
 * `usePropertiesForSwitcher` rule at `usePropertiesForSwitcher.ts:25-27`).
 *
 * `currentUser` is currently unused — kept on the signature to mirror
 * `usePropertiesForSwitcher` and to leave room for company-scoping once
 * `UserData` exposes `companyId`. Today super_admin and managers see the
 * full client set; per-company narrowing is a follow-up.
 *
 * The output `users` array is memoized so callers can use it as a
 * `useMemo` / `useEffect` dep without spurious re-runs. This matters
 * because the shared `useUsers` hook returns the live socket-driven
 * `data` array unchanged across renders, but a non-memoized `.map(...)`
 * would allocate a fresh array each render and break consumers' dep
 * equality checks.
 */
export function useClientsForSwitcher(_currentUser: UserData | undefined): UseClientsForSwitcherResult {
    throw new Error("public-skeleton: not implemented");
}

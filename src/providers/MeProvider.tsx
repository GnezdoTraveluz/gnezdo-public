'use client';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { type User } from '@/api/users/types';
import { type UserData } from '@/containers/auth/types';
import { toCanonicalRole, type Role } from '@/lib/rbac/roles';
import feathersClient from '@/services/feathersClient';
interface MeState {
    user: User | null;
    role: Role | null;
    loading: boolean;
    feathersId: string | null;
}
export type { MeState };
const MeContext = createContext<MeState | null>(null);
interface MeProviderProps {
    /**
     * SSR-resolved session from the (home) layout's `getCurrentUser()` call.
     * Already passed `currentUser` server-side so the FIRST render has
     * `role` populated — no client-side flicker on the gated UI, no
     * `getCurrentUser()` server action needed.
     */
    currentUser: UserData | null | undefined;
    children: ReactNode;
}
/**
 * Single source of truth for the signed-in user / role.
 *
 * The old `useMe()` hook called `getCurrentUser()` (a server action) on
 * EVERY component mount. `Can` and friends chain into `useMe`, so a list
 * with N rows mounted N `Can`s and fired N server actions — observed as
 * 50+ `POST /ru/channex` round-trips when the inner table opened.
 *
 * Now: the (home) layout resolves `currentUser` once server-side and
 * seeds the provider. The provider hydrates `role` synchronously from
 * the cookie payload (no `loading: true` on first paint). It then runs
 * ONE feathers `users.get()` to upgrade the cookie payload to the full
 * user record. Every downstream `useMe()` reads from context — zero
 * server actions, zero fan-out.
 *
 * `useMe()` outside the provider returns a stable default so call sites
 * outside (home) — e.g. the locale root redirect — still compile and
 * render the "loading" sentinel without throwing.
 */
export function MeProvider({ currentUser, children }: MeProviderProps) {
    throw new Error("public-skeleton: not implemented");
}
/**
 * Backwards-compatible `useMe()` reader.
 *
 * Reads from `MeContext`. When called outside a `<MeProvider>` (e.g. on a
 * page that isn't under the (home) layout), returns a stable
 * "loading" default instead of throwing — callers gate on `loading`
 * already, and crashing a render tree for a missing provider is the
 * wrong default for an SSR-heavy app.
 */
export function useMe(): MeState {
    throw new Error("public-skeleton: not implemented");
}

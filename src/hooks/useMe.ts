'use client';
import { useMe as useMeContext, type MeState } from '@/providers/MeProvider';
export type { MeState };
/**
 * Read the current user's session state from the `<MeProvider>` mounted
 * by the (home) layout. Cheap synchronous read — no server action.
 *
 * The legacy implementation called `getCurrentUser()` (a server action)
 * on every mount, which caused a 50+ call fan-out when lists rendered
 * a `<Can>` per row. The provider now resolves the user ONCE in the
 * (home) layout and the context is the only source thereafter.
 */
export function useMe(): MeState {
    throw new Error("public-skeleton: not implemented");
}

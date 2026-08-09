'use client';
import { type Property } from '@/api/properties/types';
import { type Role, isClient, isManager, isSuperadmin } from '@/lib/rbac/roles';
/**
 * Conservative synchronous fallback for the "awaiting activation" surface.
 *
 * Returns `true` iff the property is linked to Channex
 * (`channexPropertyId` set) but has never been synced
 * (`lastSyncedAt` is missing or non-numeric). The canonical source of
 * truth for this state is `ChannexChannelMapping.activationStatus`
 * (`pending_review | ready`), which lives on the BE and requires an async
 * `getChannelMappings` fetch. Until `ReconcileContainer` and the channex
 * detail UI surface the live mapping state, this conservative check is
 * the synchronous chip a manager/superadmin sees on the property card —
 * it errs on the side of not showing until a successful sync clears it.
 *
 * Mirrors `computeChannexOutOfSyncSignal`'s synchrony / RBAC discipline:
 * no BE fetch here either.
 */
export function computeChannexAwaitingActivation(property: Pick<Property, 'channexPropertyId' | 'lastSyncedAt'>, role: Role | null | undefined): boolean {
    throw new Error("public-skeleton: not implemented");
}
/**
 * Display-only signal for "the local property record has drifted from
 * Channex since the last successful sync".
 *
 * `properties.updatedAt` is bumped by every local `patch` (resolver in
 * `gnezdo-back/src/services/properties/properties.schema.ts`), while
 * `properties.lastSyncedAt` only stamps after an explicit outbound or
 * inbound sync handler (`channex.class.ts:createProperty/updateProperty/
 * syncPropertyToLocal`). So a stale `lastSyncedAt` relative to
 * `updatedAt` is the canonical "dirty vs Channex" indicator — even when
 * `channexSyncStatus` still reads `'synced'` (a regular form save does
 * not flip it).
 *
 * Visibility: only `manager` + `super_admin`. Clients never see this —
 * the channex state machine is an operational concern. Matches the
 * card composite's existing `isClient` short-circuit at
 * `PropertyCard.tsx:166-182`.
 *
 * Filter/stats impact: none. The status-driven filter
 * (`buildPropertiesQuery.ts`) and the stats hook
 * (`properties-stats.hook.ts`) still key off `channexSyncStatus`, not
 * timestamps. Diverging the two would require product sign-off — see
 * "Out of scope" in the plan file.
 */
export interface ChannexOutOfSyncSignal {
    /** True when the property record has local edits the BE hasn't yet pushed. */
    dirty: boolean;
    /** True when the caller role is allowed to see the badge. */
    visible: boolean;
    /**
     * Lag in milliseconds between the last local edit and the last sync.
     * Useful for tooltips ("drifted 12 minutes ago"). `null` when not
     * dirty (no signal to communicate).
     */
    lagMs: number | null;
}
export function computeChannexOutOfSyncSignal(property: Pick<Property, 'channexPropertyId' | 'updatedAt' | 'lastSyncedAt'>, role: Role | null | undefined): ChannexOutOfSyncSignal {
    throw new Error("public-skeleton: not implemented");
}

'use server';
/**
 * Read the last successful Full Sync timestamp for a property. Used by
 * the manual Full Sync button on `/bookings/rates` to render the
 * "synced X minutes ago — wait Yh Zm" cooldown indicator and to
 * short-circuit a click that's still inside the 24h window.
 *
 * BE route: `channex/ari.getLastFullSync` (custom method, see
 * `route-groups/ari-ops.ts`). The handler is staff-only (RBAC gate
 * mirrors `ariFullSync`). The response is `{ lastFullSyncAt: number |
 * null, lastTriggeredBy: 'auto' | 'manual' | null }` where
 * `lastFullSyncAt` is epoch-ms (matches the project's date convention).
 */
import { createFeathersServerClient } from '@/services/feathersServer';
export interface GetLastFullSyncResponse {
    lastFullSyncAt: number | null;
    lastTriggeredBy: 'auto' | 'manual' | null;
}
export const getLastFullSyncAt = async (channexPropertyId: string): Promise<GetLastFullSyncResponse> => {
    throw new Error("public-skeleton: not implemented");
};

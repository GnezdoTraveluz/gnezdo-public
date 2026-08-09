'use server';
/**
 * Manager-only — push the local property row's current state up to Channex.
 *
 * Flow:
 *   1. Read local property (server-side fetch for fresh state).
 *   2. Translate the local field shape (camelCase, IDs, facility ObjectIds)
 *      into Channex's snake_case payload — see
 *      `gnezdo-back/src/services/channex/channex.class.ts:updateProperty` for
 *      the authoritative field map.
 *   3. Dispatch via the Feathers REST client, which sends
 *      `PUT /channex/properties/{channexPropertyId}` with body wrapped in
 *      `{ property: { ... } }` and `X-Service-Method: updateProperty` header.
 *   4. On success, refresh the local row so the caller sees the updated
 *      `channexSyncStatus: 'synced' | 'out_of_sync' | 'failed'` + lastSyncedAt.
 *
 * Rate limiting is enforced server-side by ChannexClient (token-bucket,
 * retry/backoff, 30 s cooldown on the inbound sync — see
 * `gnezdo-back/src/services/channex/channex.limiter.ts`). If the bucket is
 * exhausted this call may take up to 120 s before returning success/failure;
 * the UI should show a loading state.
 *
 * Throws on the upstream Channex error; the local channexSyncStatus will
 * already be 'failed' (and `channexSyncError` populated) thanks to the
 * `updateProperty` catch block on the backend.
 */
import { fetchAllFacilities } from '@/api/facilities/fetchFacilities';
import { createFeathersServerClient } from '@/services/feathersServer';
import { fetchProperty } from './fetchProperty';
import { mapLocalTaxesToChannexIds } from './mapLocalTaxesToChannexIds';
import type { Property } from './types';
export interface SyncPropertyWithChannexResult {
    ok: boolean;
    /** Echo of the refreshed local property after sync (if backend update succeeded). */
    property?: Property;
    /** Set when sync fails — human-readable message. */
    error?: string;
}
/**
 * Resolve local Facility `_id` strings to the matching Channex UUIDs.
 *
 * `local.contentSettings.facilities` stores our Mongo `Facility._id` values
 * (e.g. `"65f2...abc"`). Channex's `/properties` PUT expects the upstream
 * facility UUIDs (`"facilities": ["uuid1", "uuid2"]`). Sending the raw
 * `_id` makes Channex reject the request with 422
 * `{"details":{"property":["facilities is invalid"]}}`.
 *
 * Backend `updateProperty` (channex.class.ts:474) passes the `facilities`
 * field through verbatim — it does NOT do this translation. So we map on
 * the frontend before dispatch.
 *
 * Facilities without a synced `channexId` are dropped (with a warning) so
 * they don't poison the payload — Channex would 422 the whole request
 * otherwise. The `contentSettings.facilities` array on the local row stays
 * untouched; only the wire payload is filtered.
 */
async function mapLocalFacilitiesToChannexIds(localIds: string[]): Promise<string[]> {
    throw new Error("public-skeleton: not implemented");
}
const toChannexPayload = async (local: Property): Promise<Record<string, unknown>> => {
    throw new Error("public-skeleton: not implemented");
};
export const syncPropertyWithChannex = async (localPropertyId: string): Promise<SyncPropertyWithChannexResult> => {
    throw new Error("public-skeleton: not implemented");
};

'use server';
/**
 * Enqueue a production Full Sync — server-side wrapper around the
 * `ChannexService.ariFullSync` custom method (see `channex.class.ts`).
 *
 * What this IS: the operator's "first run" action. Pushes the next 500
 * days of inventory to Channex (one push per room_type × rate_plan,
 * using the local `room_type.count` as the inventory ceiling and
 * `bookings` collection as the booked count) AND flips
 * `channex_channel_mappings.availabilityConfigured` to `true` so the
 * per-cell ARI gate and the mod/cancel recompute worker stop blocking.
 *
 * What this is NOT: a per-property diff against Channex. That is
 * `enqueueChannexReconcile` (the maintenance path used on the
 * channex/[propertyId] Tasks tab). The rates page "Full Sync" button
 * is wired here, NOT to reconcile, so the baseline is established
 * exactly once per property.
 *
 * Routes through the Feathers REST client: `POST /channex/ari` with
 * `X-Service-Method: ariFullSync` header. The method is registered
 * for the FE in `api/channex/services.ts:38` and the response is
 * `{ enqueued, taskIds?, sentNoTaskId?, failedEntries? }` per the
 * `ariFullSync` BE handler. Errors surface as-is so a BE outage
 * shows a real toast (not a silent success).
 */
import { createFeathersServerClient } from '@/services/feathersServer';
export interface ChannexFullSyncRequest {
    channexPropertyId: string;
}
export interface ChannexFullSyncResponse {
    enqueued: number;
    taskIds?: string[];
    sentNoTaskId?: number;
    failedEntries?: Array<{
        ratePlanId: string;
        dateFrom: string;
        dateTo: string;
        reason: 'rate_limited' | 'channex_error';
        error?: string;
    }>;
}
export const enqueueChannexFullSync = async (body: ChannexFullSyncRequest): Promise<ChannexFullSyncResponse> => {
    throw new Error("public-skeleton: not implemented");
};

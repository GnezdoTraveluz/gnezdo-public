'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { apiServices } from '../services';
import { type ChannexAriCurrent } from './types';
/**
 * Per-property `rows` keyed by `channexPropertyId` — matches the existing
 * `ChannexAriCurrent['rows']` row shape so the FE consumer (BookingsRatesUI)
 * can reuse its existing `ariByProperty: Map<string, Map<isoDate, row>>`
 * merge logic without a separate code path. Empty array per property
 * when the BE skipped the property (rate-limit timeout, etc.).
 *
 * `timedOut` is the channex property ids whose limiter acquire timed
 * out — those properties have NO rows in `items[]`. The FE can fall back
 * to its own per-property fetch for that subset when the batch is too
 * degraded (a fully-drained bucket can starve all properties in one
 * page load).
 */
export type ChannexAriCurrentBatchResponse = {
    items: Array<{
        propertyId: string;
        rows: ChannexAriCurrent['rows'];
    }>;
    timedOut?: string[];
};
interface FetchChannexAriCurrentBatchArgs {
    /**
     * Channex property UUIDs to include. Must be in the caller's RBAC
     * scope (BE intersects with `accessibleChannexIds` on its side).
     * Staff get 'all'; clients should keep using the single-property
     * `fetchChannexAriCurrent` because the BE endpoint is gated to
     * `super_admin` + `manager` via `verbRoles` (`channex.shared.ts`).
     */
    propertyIds: string[];
    /** Inclusive YYYY-MM-DD — same shape as the single-property path. */
    dateFrom: string;
    /** Inclusive YYYY-MM-DD. */
    dateTo: string;
    /**
     * Optional per-batch acquire ceiling in ms. The BE defaults to 30s
     * (worst case for a fully-drained per-property bucket); SSR callers
     * pass a tighter value (e.g. 5s) so a single hot tenant can't pin
     * the page render. Forwarded verbatim to the BE; BE clamps to its
     * own 30s ceiling. Defaults to undefined → BE default.
     */
    timeoutMs?: number;
}
/**
 * Read-side batch mirror of `fetchChannexAriCurrent` — calls the
 * `channex/ari` custom method `ariCurrentBatch` and returns the
 * per-property ARI rows in one round-trip.
 *
 * Bug 15 — replaces the FE's per-property `fetchChannexRatePlans` +
 * `fetchChannexAriCurrent` fan-out (2N server-actions per refresh, each
 * consuming a Channex limiter token — a 20-property refresh on a drained
 * bucket can stall ~60s). The BE's `fetchAriCurrentBatch` serializes
 * the per-property `/restrictions` calls with 80ms pacing (~1.6s for 20
 * props) so the limiter stays comfortably under its 20/min ceiling.
 *
 * Per-property failures inside the batch are swallowed by the BE helper
 * (logged + skipped), so a single broken tenant doesn't poison the
 * whole batch — the corresponding `propertyId` is simply missing from
 * the response `items[]`.
 */
export const fetchChannexAriCurrentBatch = async ({ propertyIds, dateFrom, dateTo, timeoutMs }: FetchChannexAriCurrentBatchArgs): Promise<ChannexAriCurrentBatchResponse> => {
    throw new Error("public-skeleton: not implemented");
};

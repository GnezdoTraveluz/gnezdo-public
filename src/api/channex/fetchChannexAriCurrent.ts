'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { apiServices } from '../services';
import { type ChannexAriCurrent } from './types';
interface FetchChannexAriCurrentArgs {
    channexPropertyId: string;
    /** Inclusive YYYY-MM-DD — both bounds required for a range query. */
    dateFrom: string;
    /** Inclusive YYYY-MM-DD. */
    dateTo: string;
    /**
     * Channex rate plan ids to scope the response to. REQUIRED by the
     * backend `ariCurrent` validator (`channex.class.ts:1350-1357`) — an
     * empty array throws `BadRequest: ratePlanIds required`. Callers must
     * load the property's rate plans first (via `fetchChannexRatePlans`)
     * and forward the ids here. With `Promise.allSettled` we tolerate
     * properties that have no plans yet — those should be skipped, not
     * retried.
     */
    ratePlanIds: string[];
}
/**
 * Read-side mirror of `enqueueChannexAri` — calls the `channex/ari` custom
 * method `ariCurrent`, which returns the property's currently-known ARI
 * state (rate, availability, stop_sell, min_stay, etc.) per day in the
 * given range. The `ChannexAriCurrent` type models exactly what the backend
 * normalises the Channex API into, so the caller can index it directly.
 *
 * Used by the `/bookings/rates` page to seed the calendar at SSR time so
 * the first paint already shows the real rates — no loading spinner.
 */
export const fetchChannexAriCurrent = async ({ channexPropertyId, dateFrom, dateTo, ratePlanIds }: FetchChannexAriCurrentArgs): Promise<ChannexAriCurrent> => {
    throw new Error("public-skeleton: not implemented");
};

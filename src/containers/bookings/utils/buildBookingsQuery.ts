import type { BookingStatus } from '@/api/bookings/types';
import type { Property } from '@/api/properties/types';
export interface BookingQueryFilters {
    status: BookingStatus[];
    propertyId?: string;
    propertyType?: string;
    region?: string;
    customer?: string;
    /** Unix epoch milliseconds, inclusive check-in lower bound. */
    checkInFrom?: number;
    /** Unix epoch milliseconds, inclusive check-in upper bound. */
    checkInTo?: number;
    source?: string;
}
/**
 * Builds the Feathers query clauses shared by every bookings data fetch
 * (calendar range, server-paginated list, and SSR). Callers layer their own
 * concerns on top of the returned object — pagination/sort (`$limit`/`$skip`/
 * `$sort`) and the calendar's range-overlap clause are NOT included here.
 *
 * Priority for the `propertyId` clause (most specific wins):
 *   1. `filters.propertyId` — explicit per-page filter chosen by the
 *      operator. Wins over the sidebar cookie because an explicit user
 *      choice should override a default. Without this, the property
 *      filter was effectively disabled whenever the sidebar selector
 *      had a value — the cookie always won, the dropdown was narrowed
 *      to one option, and selecting "all" was a no-op.
 *   2. `forcedId` — the sidebar `selectedPropertyId` cookie. Applies
 *      when the operator hasn't set a per-page property filter; serves
 *      as the default scope for the whole surface.
 *   3. `resolvedPropertyIds` — the `propertyType` / `region` filter
 *      resolution. Applies when no per-property filter is active.
 *
 * Channex-link gating: the bookings collection has NO `channexPropertyId`
 * column (that field lives on `properties`), so we CANNOT push a Mongo
 * `$nin` operator against `channexPropertyId` on a `bookings.find` —
 * feathers' AJV validator rejects unknown query keys. The correct gate
 * is upstream: the SSR / caller already fetched the list of channex-linked
 * property ids, and we translate that into `propertyId: { $in: [...] }`
 * via `resolvedPropertyIds`. The Bookings + Rates pages do that filtering
 * on the properties query before deriving `resolvedPropertyIds` here.
 */
export function buildBookingsQuery(filters: BookingQueryFilters, resolvedPropertyIds?: string[], forcedId?: string): Record<string, unknown> {
    throw new Error("public-skeleton: not implemented");
}
/**
 * Resolves the `propertyType`/`region`/`propertyId` filters to a concrete
 * list of property ids, or `undefined` when none of those filters are
 * active. Shared by SSR (`page.tsx`) and the client container (`BookingsUI`)
 * so both resolve the same id set from the same property list.
 */
export function resolveBookingPropertyIds(filters: {
    propertyType?: string;
    region?: string;
    propertyId?: string;
}, properties: Property[]): string[] | undefined {
    throw new Error("public-skeleton: not implemented");
}

/**
 * Canonical "property is fully synced to Channex" filter for the
 * Bookings + Rates surfaces.
 *
 * A property is considered synced iff ALL of the following hold:
 *   1. `channexPropertyId` is a non-empty string (i.e. the property
 *      row was successfully pushed to Channex and the local row
 *      stamped with the returned Channex UUID).
 *   2. `channexSyncStatus` is in `{ 'synced', 'out_of_sync' }`.
 *
 * Why `$in: ['synced', 'out_of_sync']` and NOT `$nin: ['failed']`:
 * Mongo's `$nin` matches documents where the field is "not in array
 * OR field missing". A document with `channexSyncStatus` MISSING (a
 * legacy row predating the field) or set to `null` is treated as
 * `null` for query purposes — `null` is NOT in `['failed']`, so the
 * document MATCHES `$nin: ['failed']` and is INCLUDED in the result.
 * That is the opposite of what we want — those rows are precisely
 * the unsynced ones that should be hidden. Same trap for the `'never'`
 * literal value. `$in: ['synced', 'out_of_sync']` flips the semantics:
 * the field must equal one of the listed values, so missing/null
 * fields don't match (they don't equal anything) and are correctly
 * excluded. Empirically verified against the live test DB — see the
 * `excludes properties with no channexSyncStatus or with status "never"` /
 * `null` tests in `buildChannexSyncedPropertyQuery.test.ts`.
 *
 * The schema enum (`@/api/properties/types.ts`) is
 * `'synced' | 'out_of_sync' | 'failed' | 'never'`. The first two are
 * the "live and reachable on Channex" states; `failed` rows are
 * parked by the retry worker (see
 * `gnezdo-back/src/services/channex/channex.sync.ts`) and `never`
 * rows have never been pushed to Channex.
 *
 * Why a separate util (not inlined / not folded into buildPropertiesQuery):
 *   - Three callers today (`bookings/page.tsx`, `bookings/list/page.tsx`,
 *     `bookings/rates/page.tsx`); a fourth may appear. Inlining the
 *     shape three times is exactly the drift the
 *     `buildChannexLinkedQuery.test.ts` test contract exists to
 *     prevent.
 *   - The "synced" predicate is a small Mongo clause. Adding a helper
 *     instead of a longer inline object makes the call site readable.
 *   - The `$nin: [null, '']` operator (NOT `$ne: null`) is load-bearing
 *     for `channexPropertyId` / `channexRoomTypeId` / `channexRatePlanId`:
 *     `$ne` also matches empty strings, which the properties schema
 *     (`properties.schema.ts:89-91`) accepts. Mirrors the rationale
 *     pinned in `buildChannexLinkedQuery.ts:42-49`.
 *
 * Consumed by:
 *   - SSR `src/app/[locale]/(home)/(grouped)/bookings/page.tsx`
 *   - SSR `src/app/[locale]/(home)/(grouped)/bookings/list/page.tsx`
 *   - SSR `src/app/[locale]/(home)/(grouped)/bookings/rates/page.tsx`
 *   - The runtime filter at `src/containers/bookings/components/rates/BookingsRatesUI.tsx`
 *     mirrors the same predicate client-side.
 *   - The BE defense-in-depth filter at
 *     `gnezdo-back/src/services/bookings/bookings.ts#applyChannexSyncScope`
 *     applies the same logical predicate against the properties
 *     collection.
 */
export interface BuildChannexSyncedPropertyQueryOptions {
    /**
     * When true, also require `channexRoomTypeId` and `channexRatePlanId`
     * to be non-empty strings. The rates calendar can't render ARI
     * without both (the BE `/restrictions` calls fail with
     * `ratePlanIds required`), so the rates surface needs the stricter
     * gate. The bookings surfaces don't (a booking exists even if the
     * rate plan sync failed — the booking row is independent).
     */
    requireRoomTypeAndRatePlan?: boolean;
}
export function buildChannexSyncedPropertyQuery(opts: BuildChannexSyncedPropertyQueryOptions = {}): Record<string, unknown> {
    throw new Error("public-skeleton: not implemented");
}

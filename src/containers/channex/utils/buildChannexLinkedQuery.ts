/**
 * Canonical Feathers query for fetching properties linked to Channex.
 *
 * Why this is a separate util instead of reusing `buildPropertiesQuery`:
 *   - The /channex list page groups by `owner` (one row per unique owner with
 *     linked properties), so server-side pagination by properties is
 *     misleading — `total` reflects raw property count, not the grouped row
 *     count the table actually shows.
 *   - The dropdown filter `sync: 'linked'` translates to
 *     `channexPropertyId: { $ne: null }`, but Mongo's `$ne: null` ALSO matches
 *     empty-string values (the schema at `properties.schema.ts:81` allows any
 *     `Type.String()`). This util uses `$nin: [null, '']` so both null AND
 *     empty-string values fall into the "not linked" bucket. The `$nin`
 *     against `null` also excludes missing-field docs, so no `$exists` is
 *     needed (and the backend's strict query-property schema does not allow
 *     `$exists` as an additional property on a `Type.String()` query key).
 *   - No `$skip` — we fetch ALL linked properties in a single round-trip
 *     (capped at `LINKED_LIMIT`) and paginate the GROUPED result client-side.
 *     The dataset is "users with channex-linked properties" — small in
 *     practice (typically dozens, not thousands) — so a single capped find
 *     is cheaper than per-page finds.
 *
 * Consumed by both:
 *   - SSR `src/app/[locale]/(home)/(grouped)/channex/page.tsx`
 *   - client `src/containers/channex/ChannexUI.tsx::fetchChannexRows`
 * so the two never drift.
 */
const LINKED_LIMIT = 500;
export interface BuildChannexLinkedQueryOptions {
    /** Free-text search — case-insensitive regex on `title`. */
    search: string;
}
export function buildChannexLinkedQuery({ search }: BuildChannexLinkedQueryOptions): Record<string, unknown> {
    throw new Error("public-skeleton: not implemented");
}

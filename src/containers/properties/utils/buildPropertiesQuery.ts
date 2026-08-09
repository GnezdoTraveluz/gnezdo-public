import type { FilterKey, PropertiesFilters } from '../types';
export interface BuildPropertiesQueryOptions {
    filters: PropertiesFilters;
    pagination: {
        page: number;
        pageSize: number;
    };
    tab: FilterKey;
    search: string;
    /**
     * Server-side scope for client-role callers — pins `ownerId` to a
     * single user. Passed from `currentUser.feathersId` at the SSR page and
     * the client refetch path in `PropertiesUI` so the two never drift.
     * When set, takes precedence over the dropdown `ownerId` filter so a
     * client cannot widen the scope by switching the dropdown.
     */
    forcedOwnerId?: string | null;
    /**
     * Pin the query to a single property id — sourced from the
     * `selectedPropertyId` cookie when the operator picks a property in the
     * top-bar switcher. Applied as the strictest filter (overrides tab,
     * type, and search) so the entire page narrows to one property.
     * `forcedOwnerId` still applies in addition — defence in depth.
     */
    forcedId?: string;
}
/**
 * Resolved `currentUser` shape used by the scope helpers. Only the fields
 * we actually need — keeps the helpers pure and easy to test.
 */
export interface ScopedCaller {
    role: string | null | undefined;
    feathersId?: string | null | undefined;
}
/**
 * Decide the `forcedOwnerId` for a properties list query based on the
 * caller's role.
 *
 *   - `client` → their own `feathersId` (the Mongo `_id` of the user
 *     record, which the backend `propertiesDataResolver` stamps into
 *     `ownerId` on create). Backend `properties.before.find` is currently
 *     dead code (the `applyPropertyScope` hook is defined but never
 *     registered — see `gnezdo-back/src/services/properties/properties.ts:99`),
 *     so the FE is the only scope gate. RBAC always wins for `client`
 *     role — clients have no scope picker; the page shows only their own.
 *   - `manager` / `super_admin` → `null` (no restriction).
 *   - Unknown / missing role → `null` (defensive — never accidentally
 *     restrict a higher-privilege caller to one user's listings).
 *
 * Returns `null` (not `undefined`) so callers can pass the result straight
 * into `buildPropertiesQuery` without an extra `?? null` at every site.
 */
export const resolvePropertiesScope = (caller: ScopedCaller | null | undefined): string | null => {
    throw new Error("public-skeleton: not implemented");
};
/**
 * Single source of truth for translating property filters → Feathers query.
 *
 * Consumed by both the SSR route (`app/.../properties/page.tsx`) and the
 * client container (`containers/properties/PropertiesUI.tsx`) so the two
 * never drift. Mirrors the bookings pattern at
 * `containers/bookings/utils/buildBookingsQuery.ts:20`.
 *
 * The `'all'` tab uses explicit `$in` clauses (not "no filter") so the
 * backend find hook cannot silently exclude rows by `status` or
 * `moderationStatus` for the caller's role. Just-created properties ship
 * with `status='active'` + `moderationStatus='pending'`; without the
 * explicit `$in`, a backend default that hides pending rows keeps new
 * properties invisible in /properties?tab=all. See Fix 6 in
 * `~/.claude/plans/create-a-plan-to-binary-giraffe.md`.
 */
export function buildPropertiesQuery({ filters, pagination, tab, search, forcedOwnerId, forcedId }: BuildPropertiesQueryOptions): Record<string, unknown> {
    throw new Error("public-skeleton: not implemented");
}

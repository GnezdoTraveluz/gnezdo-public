import { isSuperadmin, toCanonicalRole, type Role } from '@/lib/rbac/roles';
/**
 * Single source of truth for "should the viewer not see this user row?".
 *
 * Mirrors the existing action-level pattern (`canEdit` / `canManage` in
 * `utils/config.tsx:66,177`) — superadmin rows are hidden from manager
 * viewers, never from superadmin viewers.
 */
export function shouldHideSuperadminRow(viewerRole: Role | null, row: {
    role?: string | null;
}): boolean {
    throw new Error("public-skeleton: not implemented");
}
/**
 * Feathers query clause that excludes superadmin rows. Apply ONLY when the
 * viewer is a manager — superadmin viewers must see every row.
 *
 * Kept as an alias of `managerQuery()` for the groups page where the
 * exclusion-based clause still applies (no role narrowing there).
 */
export function nonSuperadminQuery(): Record<string, unknown> {
    throw new Error("public-skeleton: not implemented");
}
/**
 * Feathers query clause that narrows the users table to client-role rows
 * only. Applied when the viewer is a manager (managers don't manage other
 * managers or superadmins through this view). Superadmins see the full set.
 */
export function managerQuery(): Record<string, unknown> {
    throw new Error("public-skeleton: not implemented");
}
/**
 * Build the role-narrowing clause for the users page based on the viewer's
 * role. Centralised so the server page and the client refetch call stay in
 * lockstep.
 */
export function usersScopeClause(viewerRole: Role | null): Record<string, unknown> {
    throw new Error("public-skeleton: not implemented");
}
/**
 * Filters superadmin rows from a list when the viewer is a manager.
 * Use on realtime upserts where the server cannot pre-filter.
 */
export function filterOutSuperadmins<T extends {
    role?: string | null;
}>(viewerRole: Role | null, list: T[]): T[] {
    throw new Error("public-skeleton: not implemented");
}
/**
 * Translate the group-filter `Select` value into a Feathers query clause.
 *
 * - `'all'` (default) → no clause
 * - `'unassigned'` → rows with no group assigned (`userGroupId: null`)
 * - any other value → exact `userGroupId` match
 *
 * Returns an empty object for unknown values so callers can spread safely.
 */
export function buildGroupFilter(groupFilter: string | undefined): Record<string, unknown> {
    throw new Error("public-skeleton: not implemented");
}

import { describe, expect, it } from 'vitest';
import type { PropertiesFilters } from '../types';
import { buildPropertiesQuery, resolvePropertiesScope } from './buildPropertiesQuery';
const baseFilters: PropertiesFilters = {
    type: 'all',
    moderation: 'none',
    sync: 'none',
    ownerId: 'all'
};
const baseOptions = {
    filters: baseFilters,
    pagination: { page: 1, pageSize: 20 },
    tab: 'all' as const,
    search: ''
};
/**
 * RBAC: client role must only ever see their own properties.
 *
 * Backend's `properties.before.find` is currently dead code (the
 * `applyPropertyScope` function is defined but never registered — see
 * `gnezdo-back/src/services/properties/properties.ts:99`). So the FE has
 * to be the gate, and `forcedOwnerId` is the front-door. Three failure
 * modes these tests pin down:
 *
 *   1. `forcedOwnerId` is silently ignored → client sees another client's
 *      listings (data leak across tenants).
 *   2. `forcedOwnerId` coexists with a dropdown `ownerId: 'all'` filter
 *      that ALSO needs to apply → both must compose cleanly.
 *   3. `forcedOwnerId` can be defeated by setting dropdown `ownerId` to
 *      another user → the scoped value MUST take precedence.
 */
describe('buildPropertiesQuery — RBAC scoping via forcedOwnerId', () => {
    throw new Error("public-skeleton: not implemented");
});
describe('buildPropertiesQuery — tab/status filters', () => {
    throw new Error("public-skeleton: not implemented");
});
describe('buildPropertiesQuery — dropdown filters', () => {
    throw new Error("public-skeleton: not implemented");
});
describe('buildPropertiesQuery — pagination + sort', () => {
    throw new Error("public-skeleton: not implemented");
});
/**
 * The scope decision is the security boundary. If it returns null when it
 * should return a client id, OR returns a client id when it should return
 * null (locking a manager to one user's listings), the bug surfaces as
 * either "client sees nothing" or "manager sees one client's properties
 * only". Pin both directions here so future role-string changes don't
 * silently widen / narrow the access set.
 */
describe('resolvePropertiesScope', () => {
    throw new Error("public-skeleton: not implemented");
});

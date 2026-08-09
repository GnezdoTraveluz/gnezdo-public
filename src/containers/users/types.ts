import type { Invitation } from '@/api/invitations/types';
import type { UserGroup } from '@/api/userGroups/types';
import type { User, UserRoleLiteral } from '@/api/users/types';
export type { Invitation, User, UserGroup, UserRoleLiteral };
/**
 * Normalised role literal used in the new container — D1 backend canonical set.
 * Use this everywhere in new code instead of the legacy `string`/`superadmin` mix.
 */
export type Role = 'super_admin' | 'client' | 'manager';
/**
 * Defensive role-string normaliser. Returns the canonical `Role` for any of
 * the legacy strings the frontend has shipped over time, and `null` for
 * anything else (null / undefined / empty string / non-string / unknown
 * value). Use this at every boundary that accepts an externally-supplied role
 * (cookie payload, API response, SSR data) before comparing against
 * `Role`-typed values. `lib/rbac/roles.toCanonicalRole` re-exports this so
 * both import paths agree.
 */
export const toCanonicalRole = (role: unknown): Role | null => {
    throw new Error("public-skeleton: not implemented");
};
export type UserWithGroupName = User & {
    userGroupName?: string;
};
/** Generic `{ id, label }` pair that any of the alert-style dialogs can target. */
export type DialogTarget<TLabel = string> = {
    id: string;
    label: TLabel;
} | null;
export type GroupFilterKey = 'all' | 'unassigned' | string;
/** Badge variant mapping per D20 of the plan. */
export const ROLE_BADGE_VARIANTS: Record<Role, 'default' | 'secondary' | 'outline'> = {
    super_admin: 'default',
    manager: 'secondary',
    client: 'outline'
};

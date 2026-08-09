// Canonical role string + helpers.
// Matches backend schema: gnezdo-back/src/services/users/users.schema.ts:15-17
export type Role = 'super_admin' | 'manager' | 'client';
export const STAFF_ROLES: readonly Role[] = ['super_admin', 'manager'] as const;
export function toCanonicalRole(s: unknown): Role | null {
    throw new Error("public-skeleton: not implemented");
}
export function isStaff(role: Role | null | undefined): role is Role {
    throw new Error("public-skeleton: not implemented");
}
export function isSuperadmin(role: Role | null | undefined): role is 'super_admin' {
    throw new Error("public-skeleton: not implemented");
}
export function isManager(role: Role | null | undefined): role is 'manager' {
    throw new Error("public-skeleton: not implemented");
}
export function isClient(role: Role | null | undefined): role is 'client' {
    throw new Error("public-skeleton: not implemented");
}

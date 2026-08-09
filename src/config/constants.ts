export const SESSION_COOKIE = '__session';

// Locale constants live in `src/i18n/routing.ts` and `src/i18n/config.ts`.
// This module only carries the cookie name (shared with the rest of the app)
// and the role constants — nothing else locale-shaped.
export const LOCALE_COOKIE = 'NEXT_LOCALE';

/**
 * Canonical role string constants — source of truth for the legacy
 * `src/config/constants.ts` re-exports. New code should import from
 * `@/lib/rbac/roles` instead; this module exists only for backward
 * compatibility with the channex page guards and any other legacy callers.
 */
export const ROLES = {
    SUPER_ADMIN: 'super_admin',
    MANAGER: 'manager',
    USER: 'client'
} as const;
/** @deprecated prefer importing from `@/lib/rbac/roles` */
export type Role = 'super_admin' | 'manager' | 'client';
/** Staff = super_admin + manager. Kept here as a legacy export so the channex
 *  page guards don't need to be touched in this migration window. New code
 *  should import `STAFF_ROLES` from `@/lib/rbac/roles`. */
export const MANAGER_ROLES: Role[] = ['super_admin', 'manager'];

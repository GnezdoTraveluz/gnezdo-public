import type { AuthErrorCode, AuthMode } from '@/containers/auth/types';
/**
 * Pick the localized banner key (an i18n key under `auth.*`) for a
 * given AuthErrorCode + mode. Returns `null` for codes that should
 * stay silent — today that's only `'unknown'`, used for the
 * "Google popup closed" case.
 *
 * Client-side validation codes (`invalid_email`, `required`) and
 * transient Firebase codes (`network`) reuse the closest existing
 * key so we don't ship a half-empty catalog. Add dedicated keys
 * here if the copy ever needs to diverge.
 */
export function bannerKeyFor(mode: AuthMode, code: AuthErrorCode): string | null {
    throw new Error("public-skeleton: not implemented");
}

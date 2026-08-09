/**
 * Country metadata for the PhoneInput picker.
 *
 * Re-exports the Russian-labeled country list from `@/lib/countries` and
 * attaches each ISO 3166-1 alpha-2 code to its international dial code via
 * `libphonenumber-js/min`'s `getCountryCallingCode`. The resulting cache is
 * sorted by `priority`: CIS countries first (in `CIS_PRIORITY` order, indices
 * 0–11), then the rest of the world alphabetical by Russian label
 * (priorities 12+).
 *
 * Phase 1 (`format.ts`) builds its own dial-code → countries table from
 * `libphonenumber-js/min`'s `getCountries()` because it needs the inverse
 * lookup (dial code → list of countries) plus NANP-area overrides for
 * auto-detect UX. Phase 2 (`countries.ts`) is the separate concern of
 * surfacing a labeled, ordered country list to the picker UI — it is read
 * once at module load and never mutates.
 */
import { getCountryCallingCode } from 'libphonenumber-js/min';
import { COUNTRY_OPTIONS } from '@/lib/countries';
import { CIS_PRIORITY, NANP_AREA_EXTENSIONS } from './constants';
import type { CountryCode } from 'libphonenumber-js';
export type PhoneCountry = {
    iso: CountryCode;
    label: string;
    dialCode: string;
    /** 0 = CIS-popular; 12+ = alphabetical tail. Lower is shown first in the picker. */
    priority: number;
};
// Built once at module load; immutable for the lifetime of the bundle.
export const PHONE_COUNTRIES: readonly PhoneCountry[] = buildPhoneCountries();
function buildPhoneCountries(): readonly PhoneCountry[] {
    throw new Error("public-skeleton: not implemented");
}
/** Linear scan — array is small (~175 entries) and picker use is interactive, not hot-path. */
export function getCountryByIso(iso: CountryCode): PhoneCountry | undefined {
    throw new Error("public-skeleton: not implemented");
}
export function getCisCountries(): readonly PhoneCountry[] {
    throw new Error("public-skeleton: not implemented");
}
export function getOtherCountries(): readonly PhoneCountry[] {
    throw new Error("public-skeleton: not implemented");
}

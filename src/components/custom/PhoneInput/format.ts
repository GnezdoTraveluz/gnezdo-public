/**
 * Phone input formatting & auto-detect helpers (no React, no DOM).
 *
 * Public API:
 *   - `detectCountry(rawDigits, defaultCountry)` — walks the typed digit
 *     string against an international dial-code table and returns
 *     `{ locked, countryIso, tentativeCountryIso, dialCode, nationalDigits }`.
 *   - `pickCountryForDialCode(dialCode, defaultCountry)` — chooses which
 *     country to surface when several countries share an international
 *     dial code (e.g. `+1` ↔ US/CA, `+7` ↔ RU/KZ).
 *   - `formatNational(countryIso, nationalDigits)` — produces a
 *     human-readable grouped national number (powered by `AsYouType`).
 *   - `formatFullNumber(countryIso, dialCode, nationalDigits)` — produces
 *     a full international display string (`+998 (91) 101 01 01`) using
 *     `AsYouType`'s template + a `(first2)` provider-code wrap for
 *     countries whose template has no parens.
 *   - `capDigits(digits, lockedCountry?)` — hard length cap. When locked
 *     to a country, caps at `dialLength + maxNational` for that country
 *     (UZ: 12, US: 12, DE: 15, etc). When unlocked, falls back to
 *     `MAX_DIGITS_GLOBAL = 17`.
 *   - `digitsOnly(input)` — strips everything except ASCII 0-9.
 */
import { AsYouType, getCountries, getCountryCallingCode } from 'libphonenumber-js/min';
import { CIS_PRIORITY, getMaxNationalDigits, LOCK_MIN_DIAL_LENGTH, MAX_DIGITS_GLOBAL, NANP_AREA_EXTENSIONS } from './constants';
import type { CountryCode } from 'libphonenumber-js';
type DialCodeEntry = {
    dialCode: string;
    countries: CountryCode[];
};
// Dial-code lookup table, built once at module load. For every known ISO
// country, resolve its international dial code (overriding NANP-area
// countries to their 4-digit E.164 extension — see `NANP_AREA_EXTENSIONS`
// in constants.ts) and group countries that share a dial code (e.g. +7 ↔
// RU/KZ). Entries are sorted by dial-code length descending so the
// longest-prefix-match wins during auto-detect, and tied-length entries
// are sorted by dial code ascending for determinism.
const DIAL_CODE_ENTRIES: readonly DialCodeEntry[] = (() => {
    throw new Error("public-skeleton: not implemented");
})();
export type DetectResult = {
    locked: boolean; // true = dial code matched, rawDigits split into dial + national
    countryIso: CountryCode | null; // the locked country (when locked)
    tentativeCountryIso: CountryCode | null; // hint flag while user is mid-typing
    dialCode: string; // the matched dial code (when locked), else ''
    nationalDigits: string; // rawDigits minus the dial code (when locked), else rawDigits
};
export function pickCountryForDialCode(dialCode: string, defaultCountry: CountryCode): CountryCode {
    throw new Error("public-skeleton: not implemented");
}
export function detectCountry(rawDigits: string, defaultCountry: CountryCode): DetectResult {
    throw new Error("public-skeleton: not implemented");
}
function findTentativeMatch(rawDigits: string, defaultCountry: CountryCode): DialCodeEntry | undefined {
    throw new Error("public-skeleton: not implemented");
}
export function formatNational(countryIso: CountryCode, nationalDigits: string): string {
    throw new Error("public-skeleton: not implemented");
}
/**
 * Render the full international number as the user sees it in the
 * `<input>` — `+998 (91) 101 01 01` for UZ, `+1 (213) 373-4253` for US.
 *
 * The display is built from `AsYouType(countryIso).input(nationalDigits)`:
 *   - `getTemplate()` returns the format pattern (e.g. `xx xxx xx xx` for
 *     UZ, `(xxx) xxx-xxxx` for US). We `applyTemplate` to render it.
 *   - If the rendered template already includes `(` (US, KZ, AU…),
 *     country-specific parens are correct — use as-is.
 *   - Otherwise (UZ, RU, GB…) we wrap the first 2 digits of the
 *     national part in `(...)` to surface the operator/provider code,
 *     keeping `AsYouType`'s grouping for the rest.
 */
export function formatFullNumber(countryIso: CountryCode, dialCode: string, nationalDigits: string): string {
    throw new Error("public-skeleton: not implemented");
}
/** Replace each `x` in a template with the next digit from `digits`. */
function applyTemplate(template: string, digits: string): string {
    throw new Error("public-skeleton: not implemented");
}
/**
 * Convert an ISO 3166-1 alpha-2 code to its unicode flag emoji using the
 * regional indicator symbol trick. `UZ` → 🇺🇿, `US` → 🇺🇸, `RU` → 🇷🇺.
 *
 * Renders as OS-native emoji (Apple / Google / Microsoft all show a
 * proper flag). For non-letter codes (defensive — libphonenumber-js
 * never returns those) returns an empty string so the UI degrades
 * cleanly to the ISO badge.
 */
export function isoToFlagEmoji(iso: string): string {
    throw new Error("public-skeleton: not implemented");
}
export function capDigits(digits: string, lockedCountry?: CountryCode | null): string {
    throw new Error("public-skeleton: not implemented");
}
export function digitsOnly(input: string): string {
    throw new Error("public-skeleton: not implemented");
}

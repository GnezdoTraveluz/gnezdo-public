import { AsYouType, type CountryCode } from 'libphonenumber-js/min';
export const DEFAULT_COUNTRY: CountryCode = 'UZ';
// CIS priority order — matches src/lib/countries.ts:3-14
export const CIS_PRIORITY: readonly CountryCode[] = ['UZ', 'RU', 'KZ', 'KG', 'TJ', 'TM', 'AZ', 'AM', 'GE', 'BY', 'UA', 'MD'] as const;
// E.164 spec caps numbers at 15 digits; libphonenumber-js allows 17 in metadata
export const MAX_DIGITS_GLOBAL = 17;
// Auto-detect: lock as soon as the typed digits uniquely resolve a dial
// code. Set to 1 so single-digit dial codes (`+1` NANP, `+7` RU/KZ) lock
// on the very first keystroke — required for the single-field UX (the
// chip-based version could afford to wait; without a chip, locking late
// leaves the field stuck in tentative mode). Multi-digit dial codes
// (`+998`, `+44`, `+1242`, …) only lock when the typed buffer actually
// starts with the full code, so `1` alone doesn't lock `+1242` (BS) and
// `9` alone doesn't lock `+998` (UZ) prematurely.
export const LOCK_MIN_DIAL_LENGTH = 1;
// ITU E.164 reserves 4-digit international dial codes for several Caribbean /
// Pacific territories inside the NANP family. libphonenumber-js's metadata
// collapses them all under a shared "+1" entry (it relies on the 3-digit area
// code to disambiguate at parse time, e.g. "+1 242 …" → Bahamas). For our
// auto-detect UX we want the country to lock as soon as the user starts typing
// the 4-digit prefix, so re-route these countries to their E.164 extension
// when building the dial-code lookup table.
//
// Sources:
//   - ITU-T E.164 Annex A
//   - libphonenumber-js metadata for the matching ISO codes
export const NANP_AREA_EXTENSIONS: ReadonlyMap<CountryCode, string> = new Map([
    ['BS', '1242'], // Bahamas
    ['BB', '1246'], // Barbados
    ['AI', '1264'], // Anguilla
    ['AG', '1268'], // Antigua and Barbuda
    ['VG', '1284'], // British Virgin Islands
    ['VI', '1340'], // US Virgin Islands
    ['KY', '1345'], // Cayman Islands
    ['BM', '1441'], // Bermuda
    ['GD', '1473'], // Grenada
    ['TC', '1649'], // Turks and Caicos
    ['MS', '1664'], // Montserrat
    ['MP', '1670'], // Northern Mariana Islands
    ['GU', '1671'], // Guam
    ['AS', '1684'], // American Samoa
    ['SX', '1721'], // Sint Maarten
    ['LC', '1758'], // Saint Lucia
    ['DM', '1767'], // Dominica
    ['VC', '1784'], // Saint Vincent and the Grenadines
    ['DO', '1809'], // Dominican Republic (1809 / 1829 / 1849)
    ['TT', '1868'], // Trinidad and Tobago
    ['KN', '1869'], // Saint Kitts and Nevis
    ['JM', '1876'], // Jamaica
    ['PR', '1939'] // Puerto Rico
]);
/**
 * Per-country max national digit count, computed lazily and cached by ISO.
 * Probed via `AsYouType(country).input('1'.repeat(n)).validateLength()` —
 * the largest `n` where the result is not `'TOO_LONG'` is the cap.
 *
 * Used by `capDigits` (in `format.ts`) to truncate typed input at the right
 * boundary per country — UZ caps at 9, US at 11, DE much higher.
 *
 * Falls back to `MAX_DIGITS_GLOBAL` when metadata is unavailable (should
 * never happen for known ISO codes).
 */
const MAX_NATIONAL_CACHE = new Map<CountryCode, number>();
/** Maximum length we probe for — beyond ITU E.164's 15-digit cap is noise. */
const MAX_PROBE = 15;
export function getMaxNationalDigits(country: CountryCode): number {
    throw new Error("public-skeleton: not implemented");
}

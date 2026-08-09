/**
 * Wire-format helpers for the internal `{ countryIso, nationalDigits }`
 * shape (`PhoneValue`):
 *
 *   - `toDialCode(value)` — international dial code string for the country
 *     field (e.g. `"998"` for UZ).
 *   - `toE164(value)` — `+<dialCode><nationalDigits>` (canonical E.164).
 *   - `toBareDigits(value)` — `<dialCode><nationalDigits>`, no leading `+`.
 *   - `fromE164OrFallback(raw, fallback)` — parses a formatted or bare
 *     phone-number string back into `PhoneValue` (returns `null` on empty
 *     / whitespace / parse failure / sub-valid length). The `fallback`
 *     argument is the caller's preferred country; for bare-digit input
 *     that doesn't start with `+`, we also use it as the default-country
 *     hint after running our own auto-detect.
 */
import { getCountryCallingCode, parsePhoneNumber } from 'libphonenumber-js/min';
import { detectCountry, digitsOnly } from './format';
import type { PhoneValue } from './types';
import type { CountryCode, PhoneNumber } from 'libphonenumber-js';
export function toDialCode(value: PhoneValue): string {
    throw new Error("public-skeleton: not implemented");
}
export function toE164(value: PhoneValue): string {
    throw new Error("public-skeleton: not implemented");
}
export function toBareDigits(value: PhoneValue): string {
    throw new Error("public-skeleton: not implemented");
}
export function fromE164OrFallback(raw: string, fallback: CountryCode): PhoneValue | null {
    throw new Error("public-skeleton: not implemented");
}

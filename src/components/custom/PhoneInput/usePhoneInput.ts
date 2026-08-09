/**
 * PhoneInput state hook — single-field UX with auto-prefill (Phase 10).
 *
 * The empty input shows the default country's dial code as a visual
 * prefill (`+998 ` for UZ), so the user can just type the national
 * portion and watch the field format itself:
 *
 *   render          → display='+998 '   (prefill; cursor at end)
 *   type '9'        → draft='9989'      → display='+998 9'      (UZ locks; field grows)
 *   type '99'       → draft='99899'     → display='+998 91'     (2 national)
 *   type '998911010101' → display='+998 (91) 101 01 01'         (parens wrap)
 *   backspace all   → draft=''          → display=''           (no re-prefill)
 *
 * Country auto-detects from the leading digits; once locked, the input
 * displays `+<dial> <rest>` formatted by `formatFullNumber`. We emit
 * `{ countryIso, nationalDigits }` to the parent only at lockable
 * boundaries, so a `data.phone = '998'` round-trip doesn't collapse the
 * field back to a placeholder.
 *
 * Prefill semantics: the prefill is shown only on the first render of a
 * session (`hasInteracted === false`). Once the user types anything or
 * selects a country, backspacing to empty leaves the field truly empty
 * — no `+998 ` resurrection. The picker chip on the left also lets the
 * user switch countries manually (with flag emoji as the visual reference).
 */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { getCountryByIso } from './countries';
import { capDigits, detectCountry, digitsOnly, formatFullNumber } from './format';
import { toDialCode } from './fromE164';
import type { PhoneValue } from './types';
import type { CountryCode } from 'libphonenumber-js';
export type UsePhoneInputReturn = {
    /**
     * What to render inside the `<input>`. Always the full international
     * number once the country is locked; raw tentative digits otherwise;
     * empty string when the buffer is empty.
     */
    inputValue: string;
    /**
     * Bare national digits (no formatting, no dial code). Empty when no
     * country is locked yet — useful for callers that want to show the
     * current national portion in a helper text.
     */
    nationalDigits: string;
    /** Currently locked country ISO, or null when the user is mid-typing. */
    countryIso: CountryCode | null;
    /** True when the country is locked (typed dial code uniquely resolved). */
    isLocked: boolean;
    /** Bound to `<input onChange>` — receives raw `input.value`. */
    onInputChange: (raw: string) => void;
    /**
     * Bound to a country-picker select callback. Default PhoneInput no
     * longer renders a picker; kept for callers that want explicit UX.
     */
    onCountryChange: (iso: CountryCode) => void;
    /** Bound to a clear button — clears draft and emits null. */
    onClear: () => void;
};
const isSameValue = (a: PhoneValue | null, b: PhoneValue | null): boolean => {
    throw new Error("public-skeleton: not implemented");
};
export function usePhoneInput({ value, onChange, defaultCountry = 'UZ' }: {
    value: PhoneValue | null;
    onChange: (v: PhoneValue | null) => void;
    defaultCountry?: CountryCode;
}): UsePhoneInputReturn {
    throw new Error("public-skeleton: not implemented");
}

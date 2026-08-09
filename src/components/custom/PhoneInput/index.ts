/**
 * Public surface of the PhoneInput component (Phase 9 — single-field UX).
 *
 *   - `PhoneInput` — the React component
 *   - `usePhoneInput` — the state hook (and its derived types)
 *   - The E.164 helpers (`toE164`, `toBareDigits`, `toDialCode`,
 *     `fromE164OrFallback`) — wire-format conversions for callers
 *   - The shared types (`PhoneValue`, `PhoneInputProps`)
 *   - `formatFullNumber` — render the full international display string
 *     (callers that surface the number outside the input — e.g. a
 *     confirmation toast — should use the same formatter)
 *   - `DEFAULT_COUNTRY` — the shared fallback ISO
 *
 * Internal helpers (`formatNational`, `detectCountry`, `digitsOnly`,
 * `capDigits`, `CIS_PRIORITY`, `NANP_AREA_EXTENSIONS`, `MAX_DIGITS_GLOBAL`,
 * `LOCK_MIN_DIAL_LENGTH`) and the `CountryCodePicker` are deliberately NOT
 * exported. The picker is internal to the assembled component; the
 * formatting utilities are pure helpers that callers should not depend on
 * directly (the hook owns the state machine).
 */
export { PhoneInput } from './PhoneInput';
export { usePhoneInput, type UsePhoneInputReturn } from './usePhoneInput';
export { toE164, toBareDigits, toDialCode, fromE164OrFallback } from './fromE164';
export { formatFullNumber } from './format';
export type { PhoneValue, PhoneInputProps } from './types';
export { DEFAULT_COUNTRY } from './constants';

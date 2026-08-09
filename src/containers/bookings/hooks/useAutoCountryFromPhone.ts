import { useMemo } from 'react';
import { fromE164OrFallback, type PhoneValue } from '@/components/custom/PhoneInput';
import type { CountryCode } from 'libphonenumber-js';
/**
 * Maps the on-screen phone dial-code buffer to a locked ISO country code
 * (or `null` when the buffer is empty, too short, or still tentative).
 *
 * Uses `PhoneInput`'s `fromE164OrFallback` parser to read back the same
 * `PhoneValue` that the input emits, so the auto-detect always matches
 * the chip displayed in the picker.
 *
 * The parent's "manual override" behavior is handled by the caller — this
 * hook only watches the buffer; manual country edits are not tracked.
 */
export function useAutoCountryFromPhone(buffer: string | null | undefined, defaultCountry: CountryCode = 'UZ'): CountryCode | null {
    throw new Error("public-skeleton: not implemented");
}

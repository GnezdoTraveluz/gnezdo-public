import { act, renderHook } from '@testing-library/react';
import type { CountryCode } from 'libphonenumber-js';
import { describe, expect, it, vi } from 'vitest';
import { usePhoneInput } from './usePhoneInput';
import { MAX_DIGITS_GLOBAL } from './constants';
import type { PhoneValue } from './types';
function setup(initialValue: PhoneValue | null = null, defaultCountry: CountryCode = 'UZ') {
    throw new Error("public-skeleton: not implemented");
}
describe('usePhoneInput — single-field UX', () => {
    throw new Error("public-skeleton: not implemented");
});

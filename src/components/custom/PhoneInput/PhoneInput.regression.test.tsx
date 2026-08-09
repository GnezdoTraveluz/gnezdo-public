import { act, fireEvent, screen } from '@testing-library/react';
import { useState } from 'react';
import { describe, expect, it } from 'vitest';
import { DEFAULT_COUNTRY, fromE164OrFallback, PhoneInput, toBareDigits } from '@/components/custom/PhoneInput';
import { renderWithProviders } from '@/test-utils/renderWithProviders';
import type { PhoneValue } from './types';
// Mirrors the parent-form pattern at every caller: phone persists as bare
// digits in `data.phone`, `fromE164OrFallback` parses back into `PhoneValue`.
function ControlledPhoneInput({ initial = '' }: {
    initial?: string;
}) {
    throw new Error("public-skeleton: not implemented");
}
describe('PhoneInput — single-field UX (Phase 10 — prefill + flag picker)', () => {
    throw new Error("public-skeleton: not implemented");
});

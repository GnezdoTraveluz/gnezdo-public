/**
 * Reusable international phone input (Phase 10).
 *
 * Layout: a small flag-chip on the left (opens the country picker popover)
 * and the input on the right showing the full international number. The
 * empty input is pre-filled with the default dial code (`+998 ` for UZ)
 * which the user can keep (just type the national portion) or backspace
 * to start a different country.
 *
 * Single field on the right — typing `998911010101` formats to
 * `+998 (91) 101 01 01` in real time. The flag chip on the left is the
 * UI reference for countries (per the user's request) and the manual
 * override: clicking it opens a popover with all countries + flags.
 *
 * Imported by:
 *  - src/containers/auth/components/SignUpForm.tsx
 *  - src/containers/auth/components/CompleteAuthForm.tsx
 *  - src/containers/profile/components/PersonalSection.tsx
 *  - src/containers/properties/components/form/GeneralSection.tsx
 *  - src/containers/bookings/components/BookingFormDrawer.tsx
 *
 * (per CLAUDE.md "Promote deliberately" rule)
 */
'use client';
import { X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { CountryCodePicker } from './CountryCodePicker';
import { usePhoneInput } from './usePhoneInput';
import type { PhoneInputProps } from './types';
export function PhoneInput({ value, onChange, defaultCountry, requiredField, error, disabled, id, name, autoFocus, autoComplete, className, ...rest }: PhoneInputProps) {
    throw new Error("public-skeleton: not implemented");
}

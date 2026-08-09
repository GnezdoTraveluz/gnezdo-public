/**
 * INTERNAL component — NOT exported from `./index.ts`.
 *
 * This is the country picker that slots into `PhoneInput.tsx`. It owns the
 * popover, the type-to-select buffer, and the CIS-priority + alphabetical
 * groups; the parent only passes the currently locked ISO and an
 * `onChange(iso)` callback that maps straight to `usePhoneInput`'s
 * `onCountryChange`. The picker deliberately accepts `CountryCode | null`
 * (not the full `PhoneValue`) so its only public surface is the one
 * dimension it controls.
 *
 * Design notes:
 *   - **Flag emoji + dial code** for country reference. Each row renders
 *     the unicode flag (🇺🇿 / 🇺🇸 / …) followed by the dial code; the
 *     trigger chip shows just the flag + chevron so it stays narrow
 *     alongside the input. ISO alpha-2 stays as accessible text on each
 *     row.
 *   - `modal={false}` on Popover — keeps the page focusable while the
 *     picker is open so Tab still moves between sibling fields.
 *   - `type="button"` on the trigger — critical: the trigger often sits
 *     inside a `<form>`; without it, Enter on the trigger submits the
 *     form instead of opening the picker.
 *   - **Type-to-select UX**: there is a name/code search field (cmdk
 *     `<CommandInput>`). Digit keystrokes are also captured via
 *     `onKeyDown` on the trigger button when the popover is closed, so
 *     Tab-to-trigger + type auto-opens it. The handler appends typed
 *     digits to a local `buffer`. `detectCountry(buffer, ...)`
 *     interprets the buffer against the dial-code table:
 *       - locked → onChange(iso), clear buffer, close popover.
 *       - tentative → highlight that row, keep popover open.
 *       - no match → empty-state message, keep popover open.
 *     ESC and outside-click close without auto-selecting.
 *   - `<Command shouldFilter={false}>` — cmdk's built-in filter is
 *     disabled because we drive highlighting externally.
 */
'use client';
import { Check, ChevronsUpDown } from 'lucide-react';
import { useTranslations } from 'next-intl';
import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator } from '@/components/ui/command';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { DEFAULT_COUNTRY } from './constants';
import { getCisCountries, getCountryByIso, getOtherCountries, type PhoneCountry } from './countries';
import { detectCountry, isoToFlagEmoji } from './format';
import type { CountryCode } from 'libphonenumber-js';
interface CountryCodePickerProps {
    /** Currently locked ISO, or `null` when nothing is selected yet. */
    value: CountryCode | null;
    /** Fired with the picked ISO; parent maps this to `usePhoneInput.onCountryChange`. */
    onChange: (iso: CountryCode) => void;
    disabled?: boolean;
    /** Visual variant for the trigger. `compact` = flag + chevron only. */
    variant?: 'compact' | 'full';
}
const FLAG_CLASSES = 'text-base leading-none';
const ISO_BADGE_CLASSES = 'font-mono text-[10px] font-semibold px-1 py-0.5 rounded-sm tabular-nums bg-muted text-foreground/70';
const DIAL_CLASSES = 'text-muted-foreground text-xs tabular-nums';
const ROW_CLASSES = cn('flex items-center gap-3 px-3 py-2.5 cursor-pointer rounded-md', 'data-[highlighted=true]:bg-accent data-[highlighted=true]:text-accent-foreground');
export function CountryCodePicker({ value, onChange, disabled, variant = 'full' }: CountryCodePickerProps) {
    throw new Error("public-skeleton: not implemented");
}
interface CountryRowProps {
    country: PhoneCountry;
    selected: boolean;
    matched: boolean;
    onSelect: (iso: CountryCode) => void;
}
function CountryRow({ country, selected, matched, onSelect }: CountryRowProps) {
    throw new Error("public-skeleton: not implemented");
}

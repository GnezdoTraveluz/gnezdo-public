'use client';
/**
 * Searchable country combobox for the bookings form. Replaces the static
 * `<Select>` backed by `utils/config.ts#COUNTRIES` (only 6 entries, UZ
 * enabled) with the full ISO 3166-1 list from `@/lib/countries`.
 *
 * Pattern mirrors `CountryCodePicker` (Popover + Command + custom filter),
 * but drops the dial-code column and the dial-code buffer (not relevant
 * for a customer-country field) — keeps the ISO badge + flag + searchable
 * `<Command>` row. `shouldFilter={false}` + a manual row match across the
 * ISO code and the Russian label so searching "us" / "U.S." / "США"
 * all surface "US".
 *
 * Container-local — only consumer is `BookingFormDrawer`. Promote to
 * `components/custom/` once a second container needs it.
 */
import { Check, ChevronsUpDown } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useMemo, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { COUNTRY_OPTIONS } from '@/lib/countries';
import { cn } from '@/lib/utils';
import { countryFlagEmoji } from '../utils/countryFlag';
interface BookingsCountrySelectProps {
    /** Selected ISO alpha-2 code, or `''` when nothing is picked. */
    value: string;
    onChange: (value: string) => void;
    /** Placeholder shown in the trigger when `value` is empty. */
    placeholder?: string;
    disabled?: boolean;
    /** Trigger className — defaults to the same height/look as `<SelectTrigger>`. */
    triggerClassName?: string;
    /** Optional aria-label override; defaults to `placeholder`. */
    ariaLabel?: string;
}
export function BookingsCountrySelect({ value, onChange, placeholder, disabled, triggerClassName, ariaLabel }: BookingsCountrySelectProps) {
    throw new Error("public-skeleton: not implemented");
}
interface CountryRowProps {
    code: string;
    label: string;
    selected: boolean;
    onSelect: (code: string) => void;
}
function CountryRow({ code, label, selected, onSelect }: CountryRowProps) {
    throw new Error("public-skeleton: not implemented");
}

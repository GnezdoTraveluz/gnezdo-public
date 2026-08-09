'use client';
import { format, startOfDay } from 'date-fns';
import { CalendarIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import type { DateRange } from 'react-day-picker';
interface DateRangePopoverFieldProps {
    /** Epoch-ms `from` — `null` means unset / placeholder shown. */
    dateFrom: number | null;
    /** Epoch-ms `to` — `null` means unset / placeholder shown. */
    dateTo: number | null;
    /**
     * Called whenever the user picks a range. Either both endpoints are
     * `number` (complete range) or both are `null` (cleared). Partial
     * selections (`from` set, `to` null) are emitted as-is so the parent
     * can show the intermediate state if it wants to — the helper keeps
     * the popover open until both endpoints are picked.
     */
    onChange: (from: number | null, to: number | null) => void;
    /** Field id for the "from" trigger — wired to the parent `<Label htmlFor>`. */
    fromId?: string;
    /** Field id for the "to" trigger. */
    toId?: string;
    /** Placeholder label for the "from" trigger when unset. */
    fromLabel: string;
    /** Placeholder label for the "to" trigger when unset. */
    toLabel: string;
    /**
     * Disable dates before today (the default for rate-update / booking
     * flows). Pass `undefined` for fully open range (bookings history
     * filters where past dates are valid).
     */
    disablePastDates?: boolean;
    /**
     * Optional "Clear" button rendered in the popover footer. When the
     * parent supports a fully-cleared state (e.g. the bookings filter
     * menu), surface the button so the operator can drop both endpoints
     * in one click. Default: hidden.
     */
    showClear?: boolean;
    /** Label for the clear button (uses `t('clear')` style string). */
    clearLabel?: string;
    /**
     * When true, the `to` cell shows a small "Check-out" indicator below
     * the date number. Used by booking forms where `dates.end` is the
     * check-out day (exclusive) and the operator benefits from seeing
     * which cell is the departure day.
     */
    showCheckoutIndicator?: boolean;
}
/**
 * From/To date-range picker with a single shared `Popover + Calendar`
 * dropdown — extracted from `bookings/components/rates/BulkUpdateDrawer`
 * so every date-range filter in the app uses the same compact two-button
 * trigger + calendar combo.
 *
 * Visual: two side-by-side buttons rendered as a single bordered field.
 * Each button shows a `CalendarIcon` + the picked date (or a muted
 * placeholder). Clicking either opens the popover; both endpoints live
 * in the same calendar so picking `from → to` is a single gesture.
 *
 * Past-date default: by default `disablePastDates=true` (matches the rate
 * update + booking-create surfaces). Pass `disablePastDates={false}` for
 * history-lookback filters where past dates are valid (e.g. the bookings
 * filter menu's check-in range).
 */
export function DateRangePopoverField({ dateFrom, dateTo, onChange, fromId, toId, fromLabel, toLabel, disablePastDates = true, showClear = false, clearLabel, showCheckoutIndicator = false }: DateRangePopoverFieldProps) {
    throw new Error("public-skeleton: not implemented");
}

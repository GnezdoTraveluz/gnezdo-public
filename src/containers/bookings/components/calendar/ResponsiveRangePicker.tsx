'use client';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { useBookingsViewport } from '@/containers/bookings/hooks/useBookingsViewport';
import type { DateRange } from 'react-day-picker';
interface ResponsiveRangePickerProps {
    rangeStart: number;
    rangeEnd: number;
    onRangeChange: (startMs: number, endMs: number) => void;
    namespace: 'bookings' | 'bookings_rates';
    triggerLabel: string;
}
const toSelectedRange = (rangeStart: number, rangeEnd: number): DateRange => ({
    from: new Date(rangeStart),
    to: new Date(rangeEnd - 1)
});
const toExclusiveRange = (range: DateRange | undefined): {
    startMs: number;
    endMs: number;
} | null => {
    throw new Error("public-skeleton: not implemented");
};
export function ResponsiveRangePicker({ rangeStart, rangeEnd, onRangeChange, namespace, triggerLabel }: ResponsiveRangePickerProps) {
    throw new Error("public-skeleton: not implemented");
}
export type { ResponsiveRangePickerProps };

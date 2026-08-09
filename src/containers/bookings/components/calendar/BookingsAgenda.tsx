'use client';
import { CalendarX2, ChevronRight, Loader2, Plus } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useMemo } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useLocale } from '@/hooks/useLocale';
import { cn } from '@/lib/utils';
import { STATUS_META } from '../../utils/bookingStatus';
import { fmtDateRange, fmtDayHeading, fmtDayHeadingShort } from '../../utils/fmt';
import type { Booking } from '@/api/bookings/types';
import type { Property } from '@/api/properties/types';
/** Day bucket: stable day key + bookings whose stay overlaps this day. */
interface DayBucket {
    date: Date;
    bookings: Booking[];
}
interface BookingsAgendaProps {
    properties: Property[];
    bookings: Booking[];
    rangeStart: number;
    rangeEnd: number;
    loading: boolean;
    onBookingClick: (booking: Booking) => void;
    onCreateAt: (propertyId: string, startMs: number, endMs: number) => void;
}
/**
 * Mobile/touch fallback for the resource-timeline calendar. When the
 * viewport is too narrow for the day-grid to be useful, render the same
 * bookings as a vertical list grouped by day — each booking becomes a
 * full-width card with property, guest, dates, and status. Tap to open
 * details; a single header-level "Add booking" button (when the user has
 * write access) opens the create form with the first available property
 * and today's date as the default.
 *
 * Read-only on touch: the keyboard-driven drag-to-create affordance
 * doesn't translate to touch, so this view exposes one primary create
 * action instead of per-day tap targets — the form drawer's date picker
 * handles the actual day selection.
 */
export function BookingsAgenda({ properties, bookings, rangeStart, rangeEnd, loading, onBookingClick, onCreateAt }: BookingsAgendaProps) {
    throw new Error("public-skeleton: not implemented");
}

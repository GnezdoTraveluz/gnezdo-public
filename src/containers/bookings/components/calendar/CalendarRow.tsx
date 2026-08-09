'use client';
import { isSameDay, isWeekend } from 'date-fns';
import { Plus } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { barLeftPx, barWidthPx, clampToRange, overlaps } from '../../utils/bookingCalendar';
import { propertyTypeLabel } from '../../utils/propertyTypeLabels';
import { BookingBar } from './BookingBar';
import { LABEL_WIDTH_PX, ONE_DAY_MS, ROW_HEIGHT_PX } from './constants';
import type { Booking } from '@/api/bookings/types';
import type { Property } from '@/api/properties/types';
interface DragSelection {
    startIndex: number;
    endIndex: number;
}
interface CalendarRowProps {
    property: Property;
    bookings: Booking[];
    days: Date[];
    dayWidth: number;
    rangeStart: number;
    rangeEnd: number;
    onBookingClick: (booking: Booking) => void;
    onCreateAt: (propertyId: string, startMs: number, endMs: number) => void;
    /** Phone tap callback; parent decides single-day vs explicit range mode. */
    onMobileCellTap?: (propertyId: string, dateMs: number) => void;
    /** Disable drag-to-create, the row-label "+" button, and the hover overlay (superadmin read-only). */
    canWrite: boolean;
    /** Responsive layout metrics shared with the day header. */
    labelWidth?: number;
    rowHeight?: number;
    /** Phone mode uses a direct empty-cell tap instead of pointer drag. */
    mobile?: boolean;
}
/**
 * One property's row: a sticky label cell (name + type badge — stays put
 * during horizontal scroll) plus a relative track of `days.length * dayWidth`
 * rendering that property's bookings as absolutely-positioned `BookingBar`s.
 * The track background also supports click-to-create on an empty day and
 * drag-to-create across a range (pointerdown → move → up), ignoring drags
 * that start on a booking bar since `BookingBar` stops propagation.
 */
export function CalendarRow({ property, bookings, days, dayWidth, rangeStart, rangeEnd, onBookingClick, onCreateAt, onMobileCellTap, canWrite, labelWidth = LABEL_WIDTH_PX, rowHeight = ROW_HEIGHT_PX, mobile = false }: CalendarRowProps) {
    throw new Error("public-skeleton: not implemented");
}

'use client';
import { useVirtualizer } from '@tanstack/react-virtual';
import { CalendarX2, Loader2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useEffect, useMemo, useRef } from 'react';
import { Card } from '@/components/ui/card';
import { eachDayInRange } from '../../utils/bookingCalendar';
import { CalendarDayHeader } from './CalendarDayHeader';
import { CalendarRow } from './CalendarRow';
import { CalendarToolbar } from './CalendarToolbar';
import { getBookingsCalendarMetrics } from './responsiveMetrics';
import type { BookingsCalendarProps } from '../../types';
/**
 * Multi-property resource-timeline ("rack") calendar.
 *
 * Desktop and phone share one virtualized grid. Phone mode keeps every
 * property row, narrows the frozen label, uses touch-sized day columns, and
 * disables drag-create in favor of a direct cell tap.
 */
export function BookingsCalendar({ properties, bookings, rangeStart, rangeEnd, dayWidth, loading, onBookingClick, onCreateAt, onMobileCellTap, onNavigate, onToday, onRangeChange, onZoom, canWrite, presentation = 'desktop', labelWidth: labelWidthProp, rowHeight: rowHeightProp }: BookingsCalendarProps) {
    throw new Error("public-skeleton: not implemented");
}

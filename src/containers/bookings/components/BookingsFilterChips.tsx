'use client';
import { X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { bookingStatusValues, STATUS_META } from '../utils/bookingStatus';
import { fmtDateShort } from '../utils/fmt';
import type { BookingFilters } from '../types';
import type { PropertyOption } from './BookingsFiltersMenu';
interface BookingsFilterChipsProps {
    filters: BookingFilters;
    onChange: (next: BookingFilters) => void;
    propertyOptions: PropertyOption[];
}
/**
 * Inline strip of dismissable filter chips. Renders above the calendar/list
 * so the active filter set is visible at a glance — "Recognition rather than
 * recall". Returns null when no filters are active.
 */
export function BookingsFilterChips({ filters, onChange, propertyOptions }: BookingsFilterChipsProps) {
    throw new Error("public-skeleton: not implemented");
}

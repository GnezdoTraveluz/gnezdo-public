'use client';
import { SlidersHorizontal, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { DateRangePopoverField } from '@/components/custom/DateRangePopoverField';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { bookingStatusValues, STATUS_META } from '../utils/bookingStatus';
import { propertyTypeLabel } from '../utils/propertyTypeLabels';
import type { BookingFilters } from '../types';
import type { BookingStatus } from '@/api/bookings/types';
export interface PropertyOption {
    id: string;
    title: string;
}
interface BookingsFiltersProps {
    filters: BookingFilters;
    onChange: (next: BookingFilters) => void;
    propertyOptions: PropertyOption[];
    propertyTypeOptions: string[];
    regionOptions: string[];
}
const ALL = '__all__';
/**
 * Single "Filters" popover — all bookings filters (status, property, property
 * type, region, check-in date range) stacked vertically inside one panel,
 * triggered from a compact button in the shared header. All state lives in
 * `BookingsUI`; this component only reads `filters` and emits the next value
 * via `onChange`.
 *
 * The check-in range now uses `DateRangePopoverField` (extracted from
 * `bookings/components/rates/BulkUpdateDrawer`) — a compact From/To
 * two-button trigger that opens one shared calendar popover. This keeps
 * the filter popover's height stable (the previous inline `<Calendar>`
 * rendered 6 weeks of cells and made the panel uncomfortably tall) and
 * mirrors the same UX the rate-update modal uses.
 */
export function BookingsFiltersMenu({ filters, onChange, propertyOptions, propertyTypeOptions, regionOptions }: BookingsFiltersProps) {
    throw new Error("public-skeleton: not implemented");
}

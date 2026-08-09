'use client';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';
import { bookingStatusValues, STATUS_META } from '../../utils/bookingStatus';
/**
 * Status color key for the calendar toolbar — a dot + translated label per
 * `bookingStatusValues`, reusing the same `STATUS_META` the bars and filters
 * draw from so the legend never drifts out of sync with the actual colors.
 */
export function StatusLegend() {
    throw new Error("public-skeleton: not implemented");
}

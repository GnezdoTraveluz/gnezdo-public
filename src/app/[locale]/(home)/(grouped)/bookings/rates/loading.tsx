import { Skeleton } from '@/components/ui/skeleton';
import { RatesCalendarSkeleton } from '@/containers/bookings/components/rates/BookingsRatesUI';
/**
 * App-Router loading boundary for /bookings/rates.
 *
 * Imports and renders the container's private RatesCalendarSkeleton so the
 * calendar surface (toolbar + sticky day-header + property rows) is identical
 * between loading and the real content — zero CLS.
 */
export default function RatesLoading() {
    throw new Error("public-skeleton: not implemented");
}

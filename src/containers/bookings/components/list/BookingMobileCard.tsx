'use client';
import { Ban, Eye, Loader2, MoreVertical } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { nights } from '../../utils/bookingCalendar';
import { STATUS_META } from '../../utils/bookingStatus';
import { fmtCurrency, fmtDateShort } from '../../utils/fmt';
import type { Booking } from '@/api/bookings/types';
import type { Property } from '@/api/properties/types';
interface BookingMobileCardProps {
    booking: Booking;
    property: Property | undefined;
    locale?: string;
    onView: (booking: Booking) => void;
    onCancel: (booking: Booking) => void;
    canWrite: boolean;
    pending: boolean;
    displayCurrency?: string;
    convert?: (amount: number, from: string, to: string) => number;
}
/**
 * Priority card for narrow screens. Hierarchy is fixed: guest + status,
 * property, dates + nights, amount. Secondary fields remain in the existing
 * details drawer. The card itself is a focusable button; the overflow menu
 * stops propagation so it doesn't also open details.
 */
export function BookingMobileCard({ booking, property, locale, onView, onCancel, canWrite, pending, displayCurrency, convert }: BookingMobileCardProps) {
    throw new Error("public-skeleton: not implemented");
}

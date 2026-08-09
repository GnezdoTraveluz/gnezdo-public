'use client';
import { useTranslations } from 'next-intl';
import DataTable from '@/components/data-table';
import { PAGE_SIZE } from '@/config/general';
import { useLocale } from '@/hooks/useLocale';
import { useBookingsViewport } from '../../hooks/useBookingsViewport';
import { BookingsMobileList } from './BookingsMobileList';
import { getBookingColumns } from './utils/config';
import type { Booking } from '@/api/bookings/types';
import type { Property } from '@/api/properties/types';
interface BookingsListProps {
    bookings: Booking[];
    loading: boolean;
    page: number;
    total: number;
    sort: {
        field: string;
        direction: 'asc' | 'desc';
    };
    onPageChange: (page: number) => void;
    onSort: (field: string) => void;
    propertyMap: Map<string, Property>;
    onView: (booking: Booking) => void;
    onCancel: (booking: Booking) => void;
    pendingId: string | null;
    /** Display currency — when set, prices convert from `booking.currency`. */
    displayCurrency?: string;
    convert?: (amount: number, from: string, to: string) => number;
    /** RBAC: when `false`, the row dropdown hides the destructive `action_cancel` item (client + super_admin). */
    canWrite: boolean;
}
/**
 * Switches between the priority card list (phone) and the existing DataTable
 * (desktop/tablet) using the bookings-local viewport mode. Server data and
 * callbacks stay identical across branches.
 */
export function BookingsList({ bookings, loading, page, total, sort, onPageChange, onSort, propertyMap, onView, onCancel, pendingId, displayCurrency, convert, canWrite }: BookingsListProps) {
    throw new Error("public-skeleton: not implemented");
}

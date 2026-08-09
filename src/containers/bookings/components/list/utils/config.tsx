'use client';
import { Ban, Eye, Loader2, MoreVertical } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { ChannelSourceLabel } from '@/containers/channex/components/ChannelSourceLabel';
import { nights } from '../../../utils/bookingCalendar';
import { STATUS_META } from '../../../utils/bookingStatus';
import { fmtCurrency, fmtDateShort } from '../../../utils/fmt';
import type { Booking } from '@/api/bookings/types';
import type { Property } from '@/api/properties/types';
import type { DataTableColumn } from '@/components/data-table';
import type { useTranslations as NextIntlUseTranslations } from 'next-intl';
/** Translator returned by `useTranslations()` (root, since bookings columns reference multiple `bookings.*` keys). */
type Translator = ReturnType<typeof NextIntlUseTranslations>;
interface GetBookingColumnsParams {
    tBookings: Translator;
    propertyMap: Map<string, Property>;
    locale?: string;
    /** Display currency — when set, prices are converted from `booking.currency` via `convert`. */
    displayCurrency?: string;
    convert?: (amount: number, from: string, to: string) => number;
    onView: (booking: Booking) => void;
    onCancel: (booking: Booking) => void;
    pendingId: string | null;
    /** RBAC: when `false`, the row dropdown hides the destructive `action_cancel` item (client + super_admin). */
    canWrite: boolean;
}
/**
 * Column factory for the bookings list table — mirrors `getUserColumns` in
 * `containers/users/utils/config.tsx`. Kept outside `BookingsList.tsx` so
 * definitions can be reused/tested independently of the table shell.
 */
export const getBookingColumns = ({ tBookings, propertyMap, locale, displayCurrency, convert, onView, onCancel, pendingId, canWrite }: GetBookingColumnsParams): DataTableColumn<Booking>[] => [
    {
        header: tBookings('col_status'),
        cell: (row) => {
            throw new Error("public-skeleton: not implemented");
        }
    },
    {
        header: tBookings('col_guest'),
        cell: (row) => (<span className="font-medium">
                {row.customerDetails.firstName} {row.customerDetails.lastName}
            </span>)
    },
    {
        header: tBookings('col_property'),
        cell: (row) => <span className="text-sm">{propertyMap.get(row.propertyId)?.title ?? '—'}</span>
    },
    {
        header: tBookings('col_source'),
        cell: (row) => <ChannelSourceLabel source={row.source} className="text-muted-foreground text-sm"/>
    },
    {
        header: tBookings('col_checkin'),
        cell: (row) => <span className="text-sm">{fmtDateShort(row.dates.start, locale)}</span>
    },
    {
        header: tBookings('col_checkout'),
        cell: (row) => <span className="text-sm">{fmtDateShort(row.dates.end, locale)}</span>
    },
    {
        header: tBookings('col_nights'),
        headerClassName: 'text-right',
        cellClassName: 'text-right',
        cell: (row) => <span className="text-sm font-semibold tabular-nums">{nights(row.dates.start, row.dates.end)}</span>
    },
    {
        header: tBookings('col_amount'),
        headerClassName: 'text-right',
        cellClassName: 'text-right',
        cell: (row) => (<span className="font-semibold tabular-nums">
                {fmtCurrency(row.totalPrice, row.currency, locale, {
                ...(displayCurrency ? { displayCurrency } : {}),
                bookingCurrency: row.currency,
                ...(convert ? { convert } : {})
            })}
            </span>)
    },
    {
        header: '',
        headerClassName: 'w-10',
        cellClassName: 'text-right',
        cell: (row) => {
            throw new Error("public-skeleton: not implemented");
        }
    }
];

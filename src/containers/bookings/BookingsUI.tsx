'use client';
import { debounce } from 'lodash';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useCallback, useEffect, useMemo, useRef, useState, useTransition } from 'react';
import { toast } from 'sonner';
import { deleteBooking } from '@/api/bookings/deleteBooking';
import { fetchAllBookings } from '@/api/bookings/fetchAllBookings';
import { fetchBookings } from '@/api/bookings/fetchBookings';
import { updateBooking } from '@/api/bookings/updateBooking';
import { apiServices } from '@/api/services';
import { type OwnerOption } from '@/components/custom/OwnerFilter';
import { SelectedPropertyChip } from '@/components/custom/SelectedPropertyChip';
import { Button } from '@/components/ui/button';
import { PAGE_SIZE } from '@/config/general';
import { useCurrencyRefresh } from '@/hooks/useCurrencyRefresh';
import { useFxRates } from '@/hooks/useFxRates';
import { can } from '@/lib/rbac/subjects';
import { useCan } from '@/lib/rbac/useCan';
import feathersClient from '@/services/feathersClient';
import { BookingDetailsDrawer } from './components/BookingDetailsDrawer';
import { BookingFormDrawer } from './components/BookingFormDrawer';
import { BookingsFilterChips } from './components/BookingsFilterChips';
import { BookingsHeader } from './components/BookingsHeader';
import { BookingsLinkedEmpty } from './components/BookingsLinkedEmpty';
import { BookingsCalendar } from './components/calendar/BookingsCalendar';
import { ZOOM_LEVELS, ONE_DAY_MS } from './components/calendar/constants';
import { BookingsList } from './components/list/BookingsList';
import { useBookingsViewport } from './hooks/useBookingsViewport';
import { overlaps } from './utils/bookingCalendar';
import { buildBookingsQuery, resolveBookingPropertyIds } from './utils/buildBookingsQuery';
import { DEFAULT_SORT, parseSort as parseSortString, toFeathersSort } from './utils/sort';
import type { PropertyOption } from './components/BookingsFiltersMenu';
import type { BookingsCalendarProps } from './types';
import type { BookingFilters, BookingsView, DetailsTarget, FormTarget } from './types';
import type { Booking, BookingStatus, PaymentStatus } from '@/api/bookings/types';
import type { Property } from '@/api/properties/types';
import type { UserData } from '@/containers/auth/types';
const DEFAULT_DAY_WIDTH = 40;
function monthBounds(reference: Date): {
    start: number;
    end: number;
} {
    throw new Error("public-skeleton: not implemented");
}
interface BookingsUIProps {
    initialBookings: Booking[];
    initialTotal: number;
    /** Calendar-row properties — narrowed to the sidebar `selectedPropertyId`
     *  cookie by the SSR page so the calendar doesn't render empty
     *  placeholders for properties the operator isn't viewing. */
    properties: Property[];
    /** Filter-dropdown properties — the FULL user-scoped list, NOT
     *  cookie-narrowed. The property filter needs every property in
     *  scope to be a selectable option; otherwise the dropdown is
     *  stuck on the cookie's value and the filter is a no-op.
     *  Falls back to `properties` when the SSR didn't pass a separate
     *  list (legacy callers / tests). */
    filterProperties?: Property[];
    currentUser?: UserData;
    searchParams?: {
        [key: string]: string | string[] | undefined;
    };
    /** Determined by the route (`/bookings` = calendar, `/bookings/list` = list) — the container is remounted per route, so this seeds fresh from props. */
    view: BookingsView;
    /** Parsed filters from the SSR searchParams. */
    initialFilters: BookingFilters;
    /** Parsed `page` searchParam — only meaningful when `view === 'list'`. */
    initialListPage: number;
    /** Parsed `sort` searchParam (`field:dir`) — only meaningful when `view === 'list'`. */
    initialListSort: string;
    /** Display currency from the global cookie; prices convert into it. */
    displayCurrency: string;
    /** Server-known visible-range bounds — only meaningful when `view === 'calendar'`. */
    initialRangeStart?: number;
    initialRangeEnd?: number;
    /** Server-computed role (passed from the page). Drives RBAC synchronously,
     *  avoiding the post-mount flicker that the client-only `useMe` hook causes. */
    // eslint-disable-next-line
    role?: import('@/lib/rbac/roles').Role;
    /** Property id selected via the sidebar selector (client role). When
     *  set, both the calendar refetch and the list refetch scope to this
     *  single property via `buildBookingsQuery(filters, ids, forcedId)`.
     *  The SSR layer already respects it; without this prop, in-page
     *  filter/range changes would drop the cookie-driven scope the
     *  moment `resolvedPropertyIds` is empty (e.g. no type/region
     *  filter). */
    selectedPropertyId?: string;
    /** SSR-parsed `?ownerId=` — staff-only filter scoping to a single client. */
    initialOwnerFilter?: string | null;
    /** Client-role users (manager / super_admin only) for the owner dropdown. */
    clientUsers?: OwnerOption[];
}
type MutatingOp = 'cancel' | 'delete';
/**
 * Smart parent for the Bookings page — mirrors `PropertiesUI`: inline state
 * (no TanStack Query), manual fetch via `fetchAllBookings` for the calendar
 * range, container-owned server-paginated fetch for the list view,
 * feathersclient socket.io real-time sync, URL-synced view/filters/pagination,
 * and drawer targets for details/create/edit.
 */
export default function BookingsUI({ initialBookings, initialTotal, properties, filterProperties, currentUser, searchParams: _searchParams, view, initialFilters, initialListPage, initialListSort, displayCurrency, initialRangeStart, initialRangeEnd, role: initialRole, selectedPropertyId, initialOwnerFilter, clientUsers = [] }: BookingsUIProps) {
    throw new Error("public-skeleton: not implemented");
}

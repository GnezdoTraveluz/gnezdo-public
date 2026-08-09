import { fetchBookings } from '@/api/bookings/fetchBookings';
import { fetchAllProperties } from '@/api/fetchAllProperties';
import { fetchUsers } from '@/api/users/fetchUsers';
import { type OwnerOption } from '@/components/custom/OwnerFilter';
import { PAGE_SIZE } from '@/config/general';
import BookingsUI from '@/containers/bookings/BookingsUI';
import { buildBookingsQuery, resolveBookingPropertyIds } from '@/containers/bookings/utils/buildBookingsQuery';
import { buildChannexSyncedPropertyQuery } from '@/containers/channex/utils/buildChannexSyncedPropertyQuery';
import { resolvePropertiesScope } from '@/containers/properties/utils/buildPropertiesQuery';
import { getCurrencyCookie } from '@/services/getCurrencyCookie';
import { getCurrentUser } from '@/services/getCurrentUser';
import { getSelectedPropertyId } from '@/services/getSelectedPropertyId';
import { parseBookingFilters, parseOwnerFilter, parseSortFeathers } from '../parseBookingSearchParams';
interface BookingsListPageProps {
    searchParams: Promise<{
        [key: string]: string;
    }>;
}
/** List (table) view — lives at `/bookings/list`, a sibling route to the calendar (`/bookings`). */
export default async function BookingsListPage({ searchParams }: BookingsListPageProps) {
    throw new Error("public-skeleton: not implemented");
}

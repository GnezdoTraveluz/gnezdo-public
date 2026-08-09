import { fetchAllBookings } from '@/api/bookings/fetchAllBookings';
import { fetchAllProperties } from '@/api/fetchAllProperties';
import { fetchUsers } from '@/api/users/fetchUsers';
import { type OwnerOption } from '@/components/custom/OwnerFilter';
import BookingsUI from '@/containers/bookings/BookingsUI';
import { buildBookingsQuery, resolveBookingPropertyIds } from '@/containers/bookings/utils/buildBookingsQuery';
import { buildChannexSyncedPropertyQuery } from '@/containers/channex/utils/buildChannexSyncedPropertyQuery';
import { resolvePropertiesScope } from '@/containers/properties/utils/buildPropertiesQuery';
import { getCurrencyCookie } from '@/services/getCurrencyCookie';
import { getCurrentUser } from '@/services/getCurrentUser';
import { getSelectedPropertyId } from '@/services/getSelectedPropertyId';
import { parseBookingFilters, parseCalendarRange, parseOwnerFilter } from './parseBookingSearchParams';
interface BookingsPageProps {
    searchParams: Promise<{
        [key: string]: string;
    }>;
}
/** Calendar view — lives at `/bookings`. The list view is a separate route (`/bookings/list`). */
export default async function BookingsPage({ searchParams }: BookingsPageProps) {
    throw new Error("public-skeleton: not implemented");
}

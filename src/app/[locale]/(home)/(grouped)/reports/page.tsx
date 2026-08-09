import { isRedirectError } from 'next/dist/client/components/redirect-error';
import { redirect } from 'next/navigation';
import { fetchBookingsList } from '@/api/dashboard/fetchBookingsList';
import { fetchChannelReport } from '@/api/dashboard/fetchChannelReport';
import { fetchGuestReport } from '@/api/dashboard/fetchGuestReport';
import { fetchPropertyReport } from '@/api/dashboard/fetchPropertyReport';
import { fetchRevenueReport } from '@/api/dashboard/fetchRevenueReport';
import { resolvePeriod } from '@/api/dashboard/period';
import { fetchProperty } from '@/api/properties/fetchProperty';
import { SelectedPropertyChip } from '@/components/custom/SelectedPropertyChip';
import { appRoutes } from '@/config/appRoutes';
import { ReportsContainer } from '@/containers/reports/ReportsContainer';
import { getCurrencyCookie } from '@/services/getCurrencyCookie';
import { getCurrentUser } from '@/services/getCurrentUser';
import { getSelectedPropertyId } from '@/services/getSelectedPropertyId';
interface ReportsPageProps {
    params: Promise<{
        locale: string;
    }>;
    searchParams: Promise<{
        period?: string;
        startDate?: string;
        endDate?: string;
    }>;
}
const unwrap = <T,>(settled: PromiseSettledResult<T | null>): T | null => (settled.status === 'fulfilled' ? settled.value : null);
/**
 * Mirror of dashboard's `tolerant()` — swallows fetcher errors but re-throws
 * `NEXT_REDIRECT` so an expired JWT still forces a re-login. See
 * `src/app/[locale]/(home)/dashboard/page.tsx:45` for the original.
 */
const tolerant = async <T,>(fn: () => Promise<T>): Promise<T | null> => {
    throw new Error("public-skeleton: not implemented");
};
export default async function ReportsPage({ params, searchParams }: ReportsPageProps) {
    throw new Error("public-skeleton: not implemented");
}

import { isRedirectError } from 'next/dist/client/components/redirect-error';
import { redirect } from 'next/navigation';
import { fetchPlatformStats } from '@/api/dashboard/fetchPlatformStats';
import { fetchRecentActivity } from '@/api/dashboard/fetchRecentActivity';
import { fetchRevenueByProperty } from '@/api/dashboard/fetchRevenueByProperty';
import { fetchRevenueTrend } from '@/api/dashboard/fetchRevenueTrend';
import { fetchSchedule } from '@/api/dashboard/fetchSchedule';
import { fetchSourceMix } from '@/api/dashboard/fetchSourceMix';
import { fetchSummary } from '@/api/dashboard/fetchSummary';
import { resolvePeriod } from '@/api/dashboard/period';
import { fetchProperty } from '@/api/properties/fetchProperty';
import { apiServices } from '@/api/services';
import { SelectedPropertyChip } from '@/components/custom/SelectedPropertyChip';
import { appRoutes } from '@/config/appRoutes';
import { DashboardContainer, type DashboardInitialDataV2 } from '@/containers/dashboard/DashboardContainer';
import { createFeathersServerClient } from '@/services/feathersServer';
import { getCurrencyCookie } from '@/services/getCurrencyCookie';
import { getCurrentUser } from '@/services/getCurrentUser';
import { getSelectedPropertyId } from '@/services/getSelectedPropertyId';
import type { Booking } from '@/api/bookings/types';
import type { Property } from '@/api/properties/types';
import type { PeriodValue } from '@/components/custom/charts/PeriodSwitcher';
export const dynamic = 'force-dynamic';
interface DashboardPageProps {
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
 * Wrap a server fetcher in a try/catch that returns null on failure.
 */
const tolerant = async <T,>(fn: () => Promise<T>): Promise<T | null> => {
    throw new Error("public-skeleton: not implemented");
};
export default async function DashboardPage({ params, searchParams }: DashboardPageProps) {
    throw new Error("public-skeleton: not implemented");
}

'use client';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { apiServices } from '@/api/services';
import { RevenueTrendChart } from '@/components/custom/charts/RevenueTrendChart';
import { BookingDetailsDrawer } from '@/containers/bookings/components/BookingDetailsDrawer';
import { useCurrencyRefresh } from '@/hooks/useCurrencyRefresh';
import { useTranslations } from '@/hooks/useTranslations';
import { usePathname, useRouter } from '@/i18n/navigation';
import { toCanonicalRole } from '@/lib/rbac/roles';
import feathersClient from '@/services/feathersClient';
import { GreetingHeader } from './components/GreetingHeader';
import { KpiStrip } from './components/KpiStrip';
import { PeriodSwitcher, type PeriodValue } from './components/PeriodSwitcher';
import { PlatformStatsRow } from './components/PlatformStatsRow';
import { RecentActivity } from './components/RecentActivity';
import { RevenueByProperty } from './components/RevenueByProperty';
import { SecondaryInsights } from './components/SecondaryInsights';
import { SourceMix } from './components/SourceMix';
import { TodaySchedule } from './components/TodaySchedule';
import { periodLabel } from './utils/periodLabel';
import type { Booking } from '@/api/bookings/types';
import type { ActivityItem, AnalyticsResponse, AnalyticsSummary, NamedCountItem, PlatformStats, SourceMixItem, TodayScheduleData, TrendSeriesPoint } from '@/api/dashboard/types';
import type { Property } from '@/api/properties/types';
import type { UserData } from '@/containers/auth/types';
import type { DetailsTarget } from '@/containers/bookings/types';
export type CurrentUser = UserData;
const REFRESH_DEBOUNCE_MS = 800;
export interface DashboardInitialDataV2 {
    summary?: AnalyticsResponse<AnalyticsSummary> | null;
    trend?: AnalyticsResponse<TrendSeriesPoint[]> | null;
    schedule?: AnalyticsResponse<TodayScheduleData> | null;
    platformStats?: AnalyticsResponse<PlatformStats> | null;
    sourceMix?: AnalyticsResponse<SourceMixItem[]> | null;
    revenueByProperty?: AnalyticsResponse<NamedCountItem[]> | null;
    recentActivity?: AnalyticsResponse<ActivityItem[]> | null;
    bookingsMap?: Map<string, Booking>;
    propertyMap?: Map<string, Property>;
}
interface DashboardContainerProps {
    initialData: DashboardInitialDataV2;
    currentUser: CurrentUser;
    locale: string;
    currency: string;
    period: PeriodValue;
    startDate?: string;
    endDate?: string;
}
export function DashboardContainer({ initialData, currentUser, locale, currency, period, startDate, endDate }: DashboardContainerProps) {
    throw new Error("public-skeleton: not implemented");
}

'use client';
import { useMemo } from 'react';
import { MemoizedKpiCard as KpiCard } from '@/components/custom/charts/KpiCard';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { fmtMoney, fmtPct } from '@/utils/dashboard-format';
import { BookingPaceChart } from './BookingPaceChart';
import { ChannelDynamicsChart } from './ChannelDynamicsChart';
import { ChannelMixDonut } from './ChannelMixDonut';
import { LeadTimeDistributionChart } from './LeadTimeDistributionChart';
import type { ChannelReportRow, RevenueReport } from '@/api/dashboard/types';
interface OverviewTabProps {
    report: RevenueReport | null;
    locale: string;
    isPending: boolean;
    /**
     * User's display-currency cookie. Used to format the KPI value so the
     * currency symbol updates when the user switches currency in the topbar
     * — `r.currency` from the data would otherwise stay pinned to the source
     * currency even after the SSR refresh.
     */
    displayCurrency: string;
    /** Optional Retry CTA forwarded to the channel-dynamics EmptyState. */
    retryAction?: {
        label: string;
        onClick: () => void;
    };
    /** Channel rows for the ChannelMixDonut. */
    channelRows?: ChannelReportRow[] | null;
    labels: {
        kpiTotalRevenue: string;
        kpiTotalBookings: string;
        kpiAdr: string;
        kpiOccupancy: string;
        kpiAlos: string;
        kpiCancellation: string;
        kpiNoShow: string;
        kpiLeadTime: string;
        chartChannelDynamics: string;
        chartBookingPace: string;
        chartChannelMix: string;
        chartLeadTimeDistribution: string;
        bookingPaceSection: string;
        channelMixSection: string;
    };
}
const DELTA_ZERO = '—';
/**
 * Overview tab — 4 KPI cards (Total Revenue, Total Bookings, ADR, Occupancy)
 * plus a stacked area chart of revenue by source. ADR is shown only when
 * revenue is single-currency; multi-currency ADR is undefined.
 *
 * KPI cards use the shared `KpiCard`. Occupancy intentionally omits a
 * sparkline: the `RevenueReport` payload has no per-day occupancy series,
 * so any sparkline there would lie about the trend. Headline + delta +
 * trend chip carry the signal — see Dashboard's `KpiStrip` for the same
 * pattern.
 */
export function OverviewTab({ report, locale, isPending, displayCurrency, retryAction, channelRows, labels }: OverviewTabProps) {
    throw new Error("public-skeleton: not implemented");
}

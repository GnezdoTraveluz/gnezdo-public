'use client';
import { MemoizedKpiCard as KpiCard } from '@/components/custom/charts/KpiCard';
import { fmtMoney } from '../utils/fmtMoney';
import type { AnalyticsSummary } from '@/api/dashboard/types';
import type { PeriodValue } from '@/components/custom/charts/PeriodSwitcher';
interface KpiStripProps {
    summary: AnalyticsSummary;
    revenueTrend: {
        revenue: number[];
    };
    /** Display currency — rendered as a badge next to the revenue KPI. */
    currency: string;
    period: PeriodValue;
    /** Translation hook returning KPI title strings. */
    t: (key: 'kpi_revenue' | 'kpi_occupancy' | 'kpi_checkins') => string;
    comparisonT: (key: 'kpi_revenue_comparison_today' | 'kpi_revenue_comparison_last_week' | 'kpi_revenue_comparison_last_period' | 'kpi_occupancy_comparison_last_week' | 'kpi_occupancy_comparison_last_period') => string;
    /** Forwarded from `useCurrencyRefresh` so cards can skeleton during a switch. */
    isPending?: boolean;
    periodBadge?: string;
}
/**
 * KPI strip. Renders two different layouts by viewport:
 *
 * - mobile (<768px): Revenue hero (full-width, big number, tall sparkline)
 *   stacked above a compact secondary KPIs (Occupancy / Check-ins).
 * - tablet/desktop (>=768px): 4-column grid with the Revenue card spanning two.
 *
 * Both layouts are mounted in the DOM at the same time and CSS picks the
 * visible one (`md:hidden` on the mobile strip, `hidden md:grid` on the
 * desktop strip).
 *
 * Occupancy / check-ins have no per-day series today;
 * rendering a flat `[x, x, x]` sparkline would lie about the trend. The
 * headline number + delta + comparison label carry the actual signal.
 */
export function KpiStrip({ summary, revenueTrend, currency, period, t, comparisonT, isPending, periodBadge }: KpiStripProps) {
    throw new Error("public-skeleton: not implemented");
}

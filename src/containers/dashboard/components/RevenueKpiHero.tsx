'use client';
import { MemoizedKpiCard as KpiCard } from '@/components/custom/charts/KpiCard';
import { fmtMoney } from '../utils/fmtMoney';
import type { AnalyticsSummary } from '@/api/dashboard/types';
interface RevenueKpiHeroProps {
    summary: AnalyticsSummary;
    /** Sparkline points — typically last 14 days of revenue. */
    sparkline: number[];
    /** Display currency — rendered inline next to the value. */
    currency: string;
    /** Localised title for the KPI label. */
    title: string;
    /** Localised comparison label (e.g. "vs today", "vs last week", "vs prior period"). */
    comparisonLabel: string;
    /** Forwarded from `useCurrencyRefresh` so the card can skeleton during a switch. */
    isPending?: boolean;
}
/**
 * Mobile hero variant of the Revenue KPI. Renders as a single full-width
 * surface at <md; the parent `KpiStrip` picks `RevenueKpiHero` for the
 * hero slot on mobile and falls back to the standard grid on tablet
 * and desktop.
 */
export function RevenueKpiHero({ summary, sparkline, currency, title, comparisonLabel, isPending }: RevenueKpiHeroProps) {
    throw new Error("public-skeleton: not implemented");
}

'use client';
import { MemoizedKpiCard as KpiCard } from '@/components/custom/charts/KpiCard';
import type { AnalyticsSummary } from '@/api/dashboard/types';
import type { PeriodValue } from '@/components/custom/charts/PeriodSwitcher';
interface KpiCarouselProps {
    summary: AnalyticsSummary;
    period: PeriodValue;
    /** Forwarded from `useCurrencyRefresh` so the cards can skeleton during a switch. */
    isPending?: boolean;
    /** Localised titles for each secondary card. */
    labels: {
        occupancy: string;
        checkIns: string;
    };
    periodBadge?: string;
}
/**
 * Horizontal carousel of compact KPI cards for the mobile dashboard.
 * Two cards (Occupancy / Check-ins) scroll horizontally with
 * snap points; the first card starts aligned to the container gutter so
 * the scroll feels like a native iOS shelf. Scrollbar is hidden so the
 * cards read as a clean strip. `items-stretch` on the flex parent
 * equalises card heights; each card has a fixed `min-h-[112px]` and a
 * fixed `w-[120px]` so the row is visually rhythmic regardless of the
 * value length inside.
 *
 * Compact variant renders title + value only (no trend chip, no
 * comparison label, no sparkline) so all cards have identical
 * layout — no height drift across the row.
 */
export function KpiCarousel({ summary, isPending, labels, periodBadge }: KpiCarouselProps) {
    throw new Error("public-skeleton: not implemented");
}

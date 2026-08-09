'use client';
import { memo, type ReactNode } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { useTranslations } from '@/hooks/useTranslations';
import { cn } from '@/lib/utils';
import { trendArrow, trendClass } from '@/utils/dashboard-format';
import { Sparkline } from './Sparkline';
import type { Trend } from '@/api/dashboard/types';
interface KpiCardProps {
    title: string;
    value: string;
    /** Optional comparison delta (e.g. "+18%" or "+4.0 pp") */
    delta?: string;
    trend?: Trend;
    /** Sparkline data points; undefined → no chart rendered. */
    sparkline?: number[];
    /** Locale-aware formatter hook for the delta line */
    comparisonLabel?: string;
    /**
     * Currency badge slot rendered to the right of the value. Use
     * `<CurrencyBadge variant="inline">USD</CurrencyBadge>` from
     * `@/components/custom/CurrencyBadge` to anchor the displayed number.
     */
    currencyBadge?: ReactNode;
    /**
     * Override the sparkline stroke color. When omitted, color follows the
     * trend direction so the curve and the delta indicator stay in sync
     * (sage for up, destructive for down, muted for flat).
     */
    sparklineColor?: string;
    /**
     * When true, renders a skeleton placeholder in the value slot. Used by
     * `DashboardContainer` while a currency refresh is in flight to prevent
     * a flash of stale data.
     */
    isPending?: boolean;
    /**
     * Forwarded to the outer Card. Use to set a column span (e.g.
     * `xl:col-span-2` for the headline Revenue KPI).
     */
    className?: string;
    /**
     * Layout variant. `default` is the dashboard strip card;
     * `hero` enlarges the value and reserves a taller sparkline slot
     * for the mobile Revenue KPI hero on the dashboard. `compact`
     * shrinks the card for horizontal carousel cards on mobile.
     * Defaults to `default` — no public API break for existing callers
     * (`OverviewTab`, `KpiStrip`).
     */
    variant?: 'default' | 'hero' | 'compact';
    /**
     * Optional period badge rendered next to the title (e.g. "7 days").
     * Shown as a small muted pill with parentheses.
     */
    periodBadge?: string;
    /**
     * Optional subtitle rendered as a muted second line below the title.
     */
    subtitle?: string;
}
/**
 * Trend → sparkline stroke color. Forest Floor (chart-1) is the same
 * positive-trend color DESIGN.md reserves for chart-1, so the curve and
 * the trend chip stay in sync visually. Destructive pulls toward brick
 * when the trend is negative; muted-foreground signals a flat baseline.
 */
const trendToSparklineColor = (trend?: Trend): string => {
    throw new Error("public-skeleton: not implemented");
};
/**
 * Promoted from `src/containers/dashboard/components/KpiCard.tsx`
 * (CLAUDE.md 2-container rule — used by `containers/dashboard/*` and
 * `containers/reports/*`). The shared card matches the archive's KPI
 * treatment: uppercase label, headline number, optional trend chip +
 * delta line, optional sparkline. Variant surface stays identical to
 * the dashboard's original so call sites can swap the import path with
 * no other changes.
 */
export function KpiCard({ title, value, delta, trend, sparkline, comparisonLabel, currencyBadge, sparklineColor, isPending, className, variant = 'default', periodBadge, subtitle }: KpiCardProps) {
    throw new Error("public-skeleton: not implemented");
}
/**
 * Memoized export — `KpiStrip` re-renders on currency refresh + realtime
 * updates; without `memo` every KPI re-runs on every parent commit even
 * when its own props didn't change. `memo` does a shallow compare; sparkline
 * arrays + strings are primitives, so equality holds between parent
 * re-renders that don't touch a specific card.
 */
export const MemoizedKpiCard = memo(KpiCard);

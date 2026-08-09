'use client';
import { useMemo } from 'react';
import { Line, LineChart, YAxis } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart';
import { sparklineDomain } from '@/utils/dashboard-format';
const chartConfig = {
    value: { label: 'Value', color: 'hsl(var(--chart-1))' }
} satisfies ChartConfig;
interface SparklineProps {
    data: number[];
    color?: string;
    height?: number;
    ariaLabel?: string;
}
const formatNumber = (n: number): string => new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(n);
/**
 * Minimal sparkline — no axes, no tooltip chrome, just a smooth curve.
 * Used inside KPI cards to show local trend.
 *
 * Promoted from `src/containers/dashboard/components/Sparkline.tsx`
 * (CLAUDE.md 2-container rule — used by `containers/dashboard/*` and
 * `containers/reports/*`).
 */
export function Sparkline({ data, color = 'hsl(var(--chart-1))', height = 56, ariaLabel }: SparklineProps) {
    throw new Error("public-skeleton: not implemented");
}

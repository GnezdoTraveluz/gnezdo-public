'use client';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, type ChartConfig } from '@/components/ui/chart';
import { Skeleton } from '@/components/ui/skeleton';
import { EmptyState } from '@/containers/dashboard/components/EmptyState';
import { fmtCompact } from '@/containers/dashboard/utils/fmtMoney';
import { useIsMobile } from '@/hooks/useMobile';
import { useTranslations } from '@/hooks/useTranslations';
import { cn } from '@/lib/utils';
import { RevenueTrendTooltip } from './RevenueTrendTooltip';
import type { TrendSeriesPoint } from '@/api/dashboard/types';
interface RevenueTrendChartProps {
    title: string;
    /** SSR-fetched points for the seed period; controlled by the parent. */
    points: TrendSeriesPoint[] | null;
    /** Locale for number formatting on axis ticks. */
    locale: string;
    /**
     * Forwarded from `useCurrencyRefresh` so the chart body can skeleton
     * during a currency switch.
     */
    isPending?: boolean;
    /** URL builder for the "View bookings" link shown in the tooltip. */
    bookingsUrlFor?: (point: TrendSeriesPoint) => string;
    periodBadge?: string;
}
const chartConfig = {
    revenue: { label: 'Revenue', color: 'hsl(var(--chart-1))' }
} satisfies ChartConfig;
export function RevenueTrendChart({ title, points, locale, isPending, bookingsUrlFor, periodBadge }: RevenueTrendChartProps) {
    throw new Error("public-skeleton: not implemented");
}

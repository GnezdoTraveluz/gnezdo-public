'use client';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { Cell, Pie, PieChart } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartLegend, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart';
import { Skeleton } from '@/components/ui/skeleton';
import { ChannelSourceLabel } from '@/containers/channex/components/ChannelSourceLabel';
import { useIsMobile } from '@/hooks/useMobile';
import { useTranslations } from '@/hooks/useTranslations';
import { cn } from '@/lib/utils';
import { EmptyState } from './EmptyState';
import type { SourceMixItem } from '@/api/dashboard/types';
interface SourceMixProps {
    title: string;
    data: SourceMixItem[] | null;
    /** Forwarded from `useCurrencyRefresh` so the chart body can skeleton during a switch. */
    isPending?: boolean;
    periodBadge?: string;
}
const PALETTE = ['hsl(var(--chart-1))', 'hsl(var(--chart-3))', 'hsl(var(--chart-2))', 'hsl(var(--chart-4))', 'hsl(var(--chart-5))'];
/** Custom legend renderer — replaces shadcn's `ChartLegendContent` so each
 *  channel row gets the brand glyph + label (same as the booking surfaces)
 *  instead of a raw source string. Recharts passes the legend payload via
 *  render-prop. */
function SourceMixLegend({ payload }: {
    payload?: ReadonlyArray<{
        value?: string;
        color?: string;
    }>;
}) {
    throw new Error("public-skeleton: not implemented");
}
export function SourceMix({ title, data, isPending, periodBadge }: SourceMixProps) {
    throw new Error("public-skeleton: not implemented");
}

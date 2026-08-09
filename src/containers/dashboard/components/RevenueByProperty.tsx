'use client';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart';
import { Skeleton } from '@/components/ui/skeleton';
import { fmtMoney } from '@/containers/dashboard/utils/fmtMoney';
import { useTranslations } from '@/hooks/useTranslations';
import { EmptyState } from './EmptyState';
import type { NamedCountItem } from '@/api/dashboard/types';
interface RevenueByPropertyProps {
    title: string;
    data: NamedCountItem[] | null;
    currency: string;
    /** Forwarded from `useCurrencyRefresh` so the chart body can skeleton during a switch. */
    isPending?: boolean;
    periodBadge?: string;
}
const chartConfig = {
    value: { label: 'Revenue', color: 'hsl(var(--chart-1))' }
} satisfies ChartConfig;
export function RevenueByProperty({ title, data, currency, isPending, periodBadge }: RevenueByPropertyProps) {
    throw new Error("public-skeleton: not implemented");
}

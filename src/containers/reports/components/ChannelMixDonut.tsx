'use client';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { EmptyState } from '@/components/custom/charts/EmptyState';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { useTranslations } from '@/hooks/useTranslations';
import { fmtMoney } from '@/utils/dashboard-format';
import type { ChannelReportRow } from '@/api/dashboard/types';
const CHART_COLORS = ['hsl(var(--chart-1))', 'hsl(var(--chart-2))', 'hsl(var(--chart-3))', 'hsl(var(--chart-4))', 'hsl(var(--chart-5))', 'hsl(var(--muted-foreground))'];
interface ChannelMixDonutProps {
    data: ChannelReportRow[] | null;
    currencyDisplay: string;
    title: string;
    isPending?: boolean;
}
interface DonutSlice {
    channelId: string;
    channelName: string;
    amount: number;
    percentage: number;
}
export function ChannelMixDonut({ data, currencyDisplay, title, isPending }: ChannelMixDonutProps) {
    throw new Error("public-skeleton: not implemented");
}

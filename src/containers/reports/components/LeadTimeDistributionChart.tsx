'use client';
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { EmptyState } from '@/components/custom/charts/EmptyState';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { useTranslations } from '@/hooks/useTranslations';
import { fmtCompact } from '@/utils/dashboard-format';
interface LeadTimeDistributionChartProps {
    data: {
        bucket: string;
        count: number;
    }[] | null;
    title: string;
    isPending?: boolean;
}
export function LeadTimeDistributionChart({ data, isPending, title }: LeadTimeDistributionChartProps) {
    throw new Error("public-skeleton: not implemented");
}

'use client';
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { EmptyState } from '@/components/custom/charts/EmptyState';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { useTranslations } from '@/hooks/useTranslations';
import { fmtCompact } from '@/utils/dashboard-format';
interface BookingPaceChartProps {
    data: {
        date: string;
        cumulativeBookings: number;
    }[] | null;
    isPending?: boolean;
    title: string;
}
export function BookingPaceChart({ data, isPending, title }: BookingPaceChartProps) {
    throw new Error("public-skeleton: not implemented");
}

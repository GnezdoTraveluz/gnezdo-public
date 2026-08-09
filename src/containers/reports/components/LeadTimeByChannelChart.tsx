'use client';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { EmptyState } from '@/components/custom/charts/EmptyState';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
const FOREST = 'hsl(var(--chart-1))';
interface LeadTimeByChannelChartProps {
    data: Array<{
        channelId: string;
        channelName: string;
        averageLeadTime: number;
        medianLeadTime: number;
    }> | null;
    title: string;
    isPending: boolean;
}
export function LeadTimeByChannelChart({ title, data, isPending }: LeadTimeByChannelChartProps) {
    throw new Error("public-skeleton: not implemented");
}

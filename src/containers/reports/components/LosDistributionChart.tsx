'use client';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { EmptyState } from '@/components/custom/charts/EmptyState';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
const FOREST = 'hsl(var(--chart-1))';
interface LosDistributionChartProps {
    data: Array<{
        bucket: string;
        count: number;
        sharePct: number;
    }> | null;
    title: string;
    isPending: boolean;
}
export function LosDistributionChart({ title, data, isPending }: LosDistributionChartProps) {
    throw new Error("public-skeleton: not implemented");
}

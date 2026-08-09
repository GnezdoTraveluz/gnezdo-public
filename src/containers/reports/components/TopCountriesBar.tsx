'use client';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { EmptyState } from '@/components/custom/charts/EmptyState';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { fmtMoney } from '@/utils/dashboard-format';
import type { CurrencyAmount } from '@/api/dashboard/types';
const FOREST = 'hsl(var(--chart-1))';
type TopCountriesBarProps = {
    data: Array<{
        country: string;
        count?: number;
        revenue?: CurrencyAmount[];
    }> | null;
    title: string;
    isPending: boolean;
    currencyDisplay: string;
    retryAction?: {
        label: string;
        onClick: () => void;
    };
};
function sortCountries(data: Array<{
    country: string;
    count?: number;
    revenue?: CurrencyAmount[];
}>, currencyDisplay: string): Array<{
    country: string;
    count?: number;
    revenue?: CurrencyAmount[];
    displayTotal: number;
}> {
    throw new Error("public-skeleton: not implemented");
}
type TooltipFormatter = (value: number, name: string) => [
    string,
    string
];
function buildFormatter(currencyDisplay: string): TooltipFormatter {
    throw new Error("public-skeleton: not implemented");
}
export function TopCountriesBar({ title, data, isPending, currencyDisplay, retryAction }: TopCountriesBarProps) {
    throw new Error("public-skeleton: not implemented");
}

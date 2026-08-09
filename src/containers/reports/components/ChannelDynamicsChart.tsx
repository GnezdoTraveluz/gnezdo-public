'use client';
import { Area, AreaChart, CartesianGrid, Legend, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { EmptyState } from '@/components/custom/charts/EmptyState';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { fmtCompact } from '@/utils/dashboard-format';
import type { DailyBookingPoint, RevenueDailyPoint } from '@/api/dashboard/types';
const SERIES_KEYS = ['telephone', 'website', 'email', 'walk-in', 'other'] as const;
/**
 * Per-series colour — references the global theme tokens (globals.css)
 * so chart colours stay in lockstep with the rest of the app. Values are
 * passed straight to Recharts which forwards them to SVG `stroke`/`fill`,
 * where modern browsers resolve `hsl(var(--token))` correctly.
 */
const SERIES_COLORS: Record<(typeof SERIES_KEYS)[number], string> = {
    telephone: 'hsl(var(--chart-1))', // forest — primary channel
    website: 'hsl(var(--primary))', // forest floor — darker direct
    email: 'hsl(var(--chart-3))', // honey gold — accent
    'walk-in': 'hsl(var(--muted-foreground))', // stone gray — neutral
    other: 'hsl(var(--chart-5))' // light green — last bucket
};
interface ChannelDynamicsChartProps {
    title: string;
    data: RevenueDailyPoint[] | null;
    isPending?: boolean;
    /** UI locale — used to format the date axis. */
    locale?: string;
    /** Optional Retry CTA surfaced by `EmptyState` when the analytics service
     *  fails. Parent owns the action — typically a `router.refresh()`. */
    retryAction?: {
        label: string;
        onClick: () => void;
    };
    /** Optional daily booking count series rendered as a secondary line. */
    dailyBookings?: DailyBookingPoint[] | null;
}
/**
 * Stacked area chart showing revenue contribution by source over time.
 * Series colours map to global theme tokens so any future palette change
 * (e.g. dark mode) flows through automatically.
 */
export function ChannelDynamicsChart({ title, data, isPending, locale = 'en-US', retryAction, dailyBookings }: ChannelDynamicsChartProps) {
    throw new Error("public-skeleton: not implemented");
}

'use client';
import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { EmptyState } from '@/components/custom/charts/EmptyState';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
/** Brand token references — see globals.css. Recharts forwards to SVG
 *  where modern browsers resolve `hsl(var(--token))` correctly. */
const REPEAT_FILL = 'hsl(var(--primary))'; // forest floor — repeat (loyal)
const NEW_FILL = 'hsl(var(--chart-3))'; // honey gold — new (acquisition)
interface RepeatVsNewPieProps {
    title: string;
    data: {
        repeat: number;
        new: number;
    } | null;
    labels: {
        repeat: string;
        new: string;
    };
    isPending?: boolean;
    /** Optional Retry CTA surfaced by `EmptyState` when the analytics service
     *  fails. Parent owns the action — typically a `router.refresh()`. */
    retryAction?: {
        label: string;
        onClick: () => void;
    };
}
/**
 * Two-slice pie for repeat vs. new guests. Empty when both counts are 0.
 * Brand palette (deepMoss + dryGrass) — see comment in `ChannelDynamicsChart`.
 */
export function RepeatVsNewPie({ title, data, labels, isPending, retryAction }: RepeatVsNewPieProps) {
    throw new Error("public-skeleton: not implemented");
}

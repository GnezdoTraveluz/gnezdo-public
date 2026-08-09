'use client';
import Link from 'next/link';
import { EmptyState } from '@/components/custom/charts/EmptyState';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { appRoutes } from '@/config/appRoutes';
import { fmtPct, fmtMoney } from '@/utils/dashboard-format';
import { RevenueCell } from './RevenueCell';
import type { ChannelReportRow } from '@/api/dashboard/types';
interface ChannelsTabProps {
    rows: ChannelReportRow[] | null;
    isPending: boolean;
    /** User's display-currency cookie. Forwarded to `RevenueCell` so the
     * currency symbol updates when the user switches currency. */
    displayCurrency: string;
    /** UI locale — passed to `fmtPct` so RU/UZ users see the local decimal. */
    locale: string;
    /** Optional Retry CTA surfaced by `EmptyState` when the analytics service
     *  fails. Parent owns the action — typically a `router.refresh()`. */
    retryAction?: {
        label: string;
        onClick: () => void;
    };
    /** Optional date range to pass as check-in filters in drill-through URLs. */
    dateRange?: {
        startDate: number;
        endDate: number;
    } | null;
    labels: {
        title: string;
        colChannel: string;
        colBookings: string;
        colRevenue: string;
        colShare: string;
        noData: string;
        colRoomNights: string;
        colGrossRevenue: string;
        colNetRevenue: string;
        colCommission: string;
        colAdr: string;
        colLeadTime: string;
        colCancellation: string;
        colPrevPeriod: string;
        days: string;
    };
}
function sumCurrencyAmounts(amounts: {
    currency: string;
    amount: number;
}[] | undefined, targetCurrency: string): number {
    throw new Error("public-skeleton: not implemented");
}
function calcRevenueDelta(current: {
    currency: string;
    amount: number;
}[] | undefined, previous: {
    currency: string;
    amount: number;
}[] | undefined, targetCurrency: string): {
    delta: number;
    pct: number;
} | null {
    throw new Error("public-skeleton: not implemented");
}
/**
 * Channels tab — one row per booking source. Revenue cell renders the
 * per-currency breakdown via `RevenueCell`; share is shown as a percent.
 */
export function ChannelsTab({ rows, isPending, displayCurrency, locale, retryAction, dateRange, labels }: ChannelsTabProps) {
    throw new Error("public-skeleton: not implemented");
}

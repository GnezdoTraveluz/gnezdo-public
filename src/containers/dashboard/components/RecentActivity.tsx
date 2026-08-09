'use client';
import { Activity, Loader2, PencilLine, UserPlus } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { EmptyState } from '@/containers/dashboard/components/EmptyState';
import { StatusChip, type StatusChipVariant } from '@/containers/dashboard/components/StatusChip';
import { fmtTimeAgo } from '@/containers/dashboard/utils/fmtDate';
import { fmtMoney } from '@/containers/dashboard/utils/fmtMoney';
import { useTranslations } from '@/hooks/useTranslations';
import { cn } from '@/lib/utils';
import type { ActivityItem } from '@/api/dashboard/types';
interface RecentActivityProps {
    data: ActivityItem[] | null;
    locale: string;
    /** Forwarded from `useCurrencyRefresh` so rows can skeleton during a switch. */
    isPending?: boolean;
    onRowClick: (bookingId: string) => void;
    loadingBookingId?: string | null;
    periodBadge?: string;
}
const statusToVariant = (raw: string): StatusChipVariant => {
    throw new Error("public-skeleton: not implemented");
};
export function RecentActivity({ data, locale, isPending, onRowClick, loadingBookingId, periodBadge }: RecentActivityProps) {
    throw new Error("public-skeleton: not implemented");
}

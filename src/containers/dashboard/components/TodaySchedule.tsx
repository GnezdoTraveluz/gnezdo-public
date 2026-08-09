'use client';
import { Calendar, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { appRoutes } from '@/config/appRoutes';
import { EmptyState } from '@/containers/dashboard/components/EmptyState';
import { fmtMoney } from '@/containers/dashboard/utils/fmtMoney';
import { useTranslations } from '@/hooks/useTranslations';
import { cn } from '@/lib/utils';
import type { ScheduleItem, TodayScheduleData } from '@/api/dashboard/types';
import type { PeriodValue } from '@/components/custom/charts/PeriodSwitcher';
interface TodayScheduleProps {
    data: TodayScheduleData | null;
    /** Forwarded from `useCurrencyRefresh` so rows can skeleton during a switch. */
    isPending?: boolean;
    onRowClick: (bookingId: string) => void;
    period: PeriodValue;
    loadingBookingId?: string | null;
    periodBadge?: string;
}
const fmtTime = (time: string): string => (time && time !== '—' ? time : '—');
interface ScheduleRowProps {
    item: ScheduleItem;
    kind: 'in' | 'out';
    onClick: () => void;
    isLoading?: boolean;
}
function ScheduleRow({ item, kind, onClick, isLoading }: ScheduleRowProps) {
    throw new Error("public-skeleton: not implemented");
}
export function TodaySchedule({ data, isPending, onRowClick, period, loadingBookingId, periodBadge }: TodayScheduleProps) {
    throw new Error("public-skeleton: not implemented");
}

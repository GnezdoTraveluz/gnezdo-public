'use client';
import Link from 'next/link';
import { Skeleton } from '@/components/ui/skeleton';
import { appRoutes } from '@/config/appRoutes';
import { fmtCompact, fmtMoney } from '@/containers/dashboard/utils/fmtMoney';
import { useTranslations } from '@/hooks/useTranslations';
import { cn } from '@/lib/utils';
import type { PlatformStats } from '@/api/dashboard/types';
import type { Role } from '@/lib/rbac/roles';
interface PlatformStatsRowProps {
    stats: PlatformStats;
    locale: string;
    /** Display currency — already applied to `stats.totalRevenue` by the analytics fetcher. */
    currency: string;
    /**
     * Viewer role — used to drop platform-wide metrics that aren't
     * meaningful for the role. Clients don't see the "users" count
     * since they manage their own account only.
     */
    viewerRole?: Role | null;
    /** Forwarded from `useCurrencyRefresh` so the row can skeleton during a switch. */
    isPending?: boolean;
}
const fmtLocalNumber = (value: number, locale: string) => new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(value ?? 0);
/**
 * Single platform banner for super-admin / manager roles. Replaces the
 * previous 5-identical-card row: same data (users, properties, bookings,
 * revenue, moderation), one card surface, inline metrics with vertical
 * separators. No nested card grid; the whole row sits on one borderless
 * surface that earns the wider strip.
 */
export function PlatformStatsRow({ stats, locale, currency, viewerRole, isPending }: PlatformStatsRowProps) {
    throw new Error("public-skeleton: not implemented");
}

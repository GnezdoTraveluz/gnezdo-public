import type { PeriodValue } from '@/components/custom/charts/PeriodSwitcher';
export type { PeriodValue };
export type ResolvedPeriod = {
    period: PeriodValue;
    startDate?: number;
    endDate?: number;
};
const ALL_PERIODS: PeriodValue[] = ['today', 'last7days', 'last30days', 'this_week', 'last_week', 'last_3_months', 'this_month', 'all', 'custom'];
export function resolvePeriod(searchParams: Record<string, string | string[] | undefined>): ResolvedPeriod {
    throw new Error("public-skeleton: not implemented");
}

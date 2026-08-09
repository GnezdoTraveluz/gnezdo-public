'use client';
import { fmtMoney } from '@/containers/dashboard/utils/fmtMoney';
import { useTranslations } from '@/hooks/useTranslations';
import type { TrendSeriesPoint } from '@/api/dashboard/types';
interface RevenueTrendTooltipProps {
    active?: boolean;
    payload?: readonly {
        payload?: TrendSeriesPoint;
    }[];
    bookingsUrlFor?: (point: TrendSeriesPoint) => string;
}
const fmtMoneyFromPoint = (point: TrendSeriesPoint): string => {
    throw new Error("public-skeleton: not implemented");
};
export function RevenueTrendTooltip({ active, payload, bookingsUrlFor }: RevenueTrendTooltipProps) {
    throw new Error("public-skeleton: not implemented");
}

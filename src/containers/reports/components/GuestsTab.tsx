'use client';
import { KpiCard } from '@/components/custom/charts/KpiCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { fmtPct } from '@/utils/dashboard-format';
import { LeadTimeByChannelChart } from './LeadTimeByChannelChart';
import { LosDistributionChart } from './LosDistributionChart';
import { RepeatVsNewPie } from './RepeatVsNewPie';
import { TopCountriesBar } from './TopCountriesBar';
import { TopGuestsTable } from './TopGuestsTable';
import type { GuestReport, CurrencyAmount } from '@/api/dashboard/types';
interface GuestsTabProps {
    report: GuestReport | null;
    isPending: boolean;
    currencyDisplay: string;
    retryAction?: {
        label: string;
        onClick: () => void;
    };
    labels: {
        title: string;
        repeatVsNewTitle: string;
        repeatGuests: string;
        newGuests: string;
        topCountriesTitle: string;
        avgStay: string;
        nights: string;
        repeatPct: string;
        newPct: string;
        avgSpendPerGuest: string;
        totalGuests: string;
        topGuestsTitle: string;
        losDistributionTitle: string;
        leadTimeByChannelTitle: string;
    };
}
export function GuestsTab({ report, isPending, currencyDisplay, retryAction, labels }: GuestsTabProps) {
    throw new Error("public-skeleton: not implemented");
}

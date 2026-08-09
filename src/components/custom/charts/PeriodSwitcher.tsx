'use client';
import * as React from 'react';
import { useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { usePathname, useRouter } from '@/i18n/navigation';
import { cn } from '@/lib/utils';
import { DateRangePopoverContent } from './DateRangePopover';
export type PeriodValue = 'today' | 'last7days' | 'last30days' | 'this_week' | 'last_week' | 'last_3_months' | 'this_month' | 'all' | 'custom';
export const RESOLVED_PERIODS: PeriodValue[] = ['today', 'last7days', 'last30days', 'this_week', 'last_week', 'last_3_months', 'custom'];
const TABS_VISIBLE_PERIODS: PeriodValue[] = ['today', 'last7days', 'last30days', 'this_week', 'last_week', 'last_3_months'];
interface PeriodSwitcherProps {
    value: PeriodValue;
    customRange?: {
        startDate: string;
        endDate: string;
    };
    paramName?: string;
    className?: string;
    labels: Partial<Record<PeriodValue, string>>;
    customLabels?: {
        apply: string;
        cancel: string;
        start: string;
        end: string;
        placeholder: string;
    };
    onCustomApply?: (range: {
        startDate: string;
        endDate: string;
    }) => void;
}
function formatCustomLabel(startDate: string, endDate: string): string {
    throw new Error("public-skeleton: not implemented");
}
/**
 * Promoted from `src/containers/dashboard/components/PeriodSwitcher.tsx`
 * (CLAUDE.md 2-container rule — used by `containers/dashboard/*` and
 * `containers/reports/*`).
 *
 * Period switcher — pushes preset selections to the URL via `router.replace`.
 * Custom range is handled via a Popover with DateRangePopoverContent.
 */
export function PeriodSwitcher({ value, customRange, paramName = 'period', className, labels, customLabels, onCustomApply }: PeriodSwitcherProps) {
    throw new Error("public-skeleton: not implemented");
}

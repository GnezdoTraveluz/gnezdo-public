'use client';
import { isSameDay, isWeekend } from 'date-fns';
import { CircleDot } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useMemo } from 'react';
import { cn } from '@/lib/utils';
import { LABEL_WIDTH_PX } from './constants';
interface MonthGroup {
    label: string;
    startIndex: number;
    span: number;
}
interface CalendarDayHeaderProps {
    days: Date[];
    dayWidth: number;
    labelWidth?: number;
}
/**
 * Sticky day header (`top-0`) aligned 1:1 with `CalendarRow` tracks — same
 * `dayWidth`, same day array, same scroll container, so columns never drift.
 * Two stacked rows: month grouping, then weekday + day number per column
 * with weekend/today tinting.
 */
export function CalendarDayHeader({ days, dayWidth, labelWidth = LABEL_WIDTH_PX }: CalendarDayHeaderProps) {
    throw new Error("public-skeleton: not implemented");
}

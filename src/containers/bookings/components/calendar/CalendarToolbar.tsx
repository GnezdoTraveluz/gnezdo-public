'use client';
import { ChevronLeft, ChevronRight, Fullscreen, ZoomIn, ZoomOut } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { fmtDateRange } from '../../utils/fmt';
import { ZOOM_LEVELS } from './constants';
import { ResponsiveRangePicker } from './ResponsiveRangePicker';
import { StatusLegend } from './StatusLegend';
interface CalendarToolbarProps {
    rangeStart: number;
    rangeEnd: number;
    onNavigate: (direction: -1 | 1) => void;
    onToday: () => void;
    onRangeChange: (startMs: number, endMs: number) => void;
    dayWidth?: number;
    onZoom?: (dayWidth: number) => void;
}
/**
 * Calendar toolbar: Today / prev / next / range picker on the left, zoom
 * controls and status legend on the right. Single flat row, no floating
 * overlays — the only chrome that breaks flat-by-default on this surface.
 */
export function CalendarToolbar({ rangeStart, rangeEnd, onNavigate, onToday, onRangeChange, dayWidth, onZoom }: CalendarToolbarProps) {
    throw new Error("public-skeleton: not implemented");
}

'use client';
import { useVirtualizer } from '@tanstack/react-virtual';
import { CalendarX2, Loader2, RefreshCw } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useMemo, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { eachDayInRange } from '../../../utils/bookingCalendar';
import { CalendarDayHeader } from './CalendarDayHeader';
import { CalendarRow } from './CalendarRow';
import { CalendarToolbar } from './CalendarToolbar';
import { LABEL_WIDTH_PX, MOBILE_DAY_WIDTH_PX, MOBILE_LABEL_WIDTH_PX, MOBILE_ROW_HEIGHT_PX, ROW_HEIGHT_PX } from './constants';
import type { RateCellCurrentRestrictions } from '../types';
import type { ChannexAriCurrent } from '@/api/channex/types';
import type { Property } from '@/api/properties/types';
export interface RatesCalendarProps {
    /** Rows to render — already scoped to the user's permissions by the parent. */
    properties: Property[];
    /** Flat per-day ARI rows (the union of every property's `ariCurrent.rows[]`). */
    ariRows: ChannexAriCurrent['rows'];
    /** Epoch ms — start of the visible window. */
    rangeStart: number;
    /** Epoch ms — end of the visible window (exclusive). */
    rangeEnd: number;
    /** Pixels per day (zoom level). */
    dayWidth: number;
    loading?: boolean;
    /**
     * Per-channex-property-id set of ISO dates (`YYYY-MM-DD`) that have at
     * least one outbox row in flight. Drives the Honey Gold "queued"
     * tint on `RateCell` so the operator sees the update is pending
     * Channex confirmation. Empty on first load; populated by
     * `BookingsRatesUI` after each `enqueueAri` call; cleared after the
     * next successful ARI refresh for that property.
     */
    queuedByProperty?: Map<string, Set<string>>;
    /**
     * Property titles whose per-property Channex bucket was drained on
     * the last fetch. Drives a contextual empty-state when the calendar
     * has zero rows to show (every property timed-out): instead of the
     * generic "no data" line, the operator sees a rate-limit-aware
     * message naming the affected properties + a "Retry now" CTA wired
     * to the same `onRefresh` callback the toolbar exposes.
     */
    rateLimitedPropertyNames?: string[];
    /** Manual refresh — re-fetches ARI for the visible range. Wired to the
     *  toolbar's refresh button. */
    onRefresh?: () => void;
    /** True while a refresh is in flight — disables the toolbar button and
     *  spins its icon so the operator doesn't stack concurrent fetches. */
    refreshPending?: boolean;
    /** Single-day cell click — opens the edit modal prefilled with that day's state. */
    onCellClick: (propertyId: string, dateMs: number, currentRate: number | undefined, currentAvailability: number | undefined, currentRestrictions: RateCellCurrentRestrictions) => void;
    /** Multi-day drag-select — opens the edit modal prefilled with the range. */
    onRangeSelected: (propertyId: string, startMs: number, endMs: number) => void;
    /** Prev/next window navigation, shifting by the current range's span. */
    onNavigate: (direction: -1 | 1) => void;
    /** Recenter the viewport on today. */
    onToday: () => void;
    /** Explicit viewport bounds change (e.g. jumping to a specific month). */
    onRangeChange: (startMs: number, endMs: number) => void;
    /** Zoom level change (px/day). */
    onZoom?: (dayWidth: number) => void;
    /** Disable cell-click handlers and per-cell tooltips (superadmin read-only). */
    canWrite: boolean;
    /** Phone mode keeps the selected property readable with touch-sized cells. */
    presentation?: 'desktop' | 'mobile';
    /** Optional responsive layout metrics. */
    labelWidth?: number;
    rowHeight?: number;
    /** Phone cell tap callback; parent decides single-day versus range mode. */
    onMobileCellTap?: RatesCalendarProps['onCellClick'];
}
/**
 * Multi-property rates/availability rack calendar.
 *
 * Mirrors the bookings rack 1:1 — `flex flex-col` Card with toolbar + sticky
 * day header + virtualized property rows. Per-day cell rendering replaces
 * booking bars: each cell shows rate value, stop-sell state, or muted dash.
 *
 * Rows are virtualized via `useVirtualizer` so 100+ properties stay smooth;
 * ARI rows are grouped by `channexPropertyId` up front so each row only
 * looks up its own cells via a `Map<isoDate, ARI row>` — O(1) per cell.
 */
export function RatesCalendar({ properties, ariRows, rangeStart, rangeEnd, dayWidth, loading, queuedByProperty, rateLimitedPropertyNames, onRefresh, refreshPending, onCellClick, onRangeSelected, onNavigate, onToday, onRangeChange, onZoom, canWrite, presentation = 'desktop', labelWidth: labelWidthProp, rowHeight: rowHeightProp, onMobileCellTap }: RatesCalendarProps) {
    throw new Error("public-skeleton: not implemented");
}

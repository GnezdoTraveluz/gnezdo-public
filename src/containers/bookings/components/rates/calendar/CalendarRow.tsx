'use client';
import { isSameDay, isWeekend } from 'date-fns';
import { useTranslations } from 'next-intl';
import { memo } from 'react';
import { useEffect, useRef, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import { type CellStateKind, deriveCellState } from '../../../utils/deriveCellState';
import { fmtCurrency, fmtRateParts } from '../../../utils/fmt';
import { propertyTypeLabel } from '../../../utils/propertyTypeLabels';
import { LABEL_WIDTH_PX, ROW_HEIGHT_PX } from './constants';
import type { RateCellCurrentRestrictions } from '../types';
import type { ChannexAriCurrent } from '@/api/channex/types';
import type { Property } from '@/api/properties/types';
import type { MouseEvent as ReactMouseEvent, PointerEvent as ReactPointerEvent } from 'react';
interface DragSelection {
    startIndex: number;
    endIndex: number;
}
interface CalendarRowProps {
    property: Property;
    /** Per-day rows for this property, keyed by ISO date (YYYY-MM-DD). `undefined` = no ARI for this property yet. */
    ariByDate?: Map<string, ChannexAriCurrent['rows'][number]>;
    days: Date[];
    dayWidth: number;
    /**
     * ISO dates (`YYYY-MM-DD`) for this property whose outbox rows are
     * still in flight (rate-limit drain, transient retry, etc.). Drives
     * the Honey Gold "queued" tint on each affected cell. `undefined`
     * and empty sets are equivalent — the row skips the queued branch
     * entirely when no entries exist.
     */
    queuedDates?: Set<string>;
    /** Click a single day cell — opens the edit modal prefilled with that day. */
    onCellClick: (propertyId: string, dateMs: number, currentRate: number | undefined, currentAvailability: number | undefined, currentRestrictions: RateCellCurrentRestrictions) => void;
    /** Drag-select across multiple days — opens the edit modal prefilled with the range. */
    onRangeSelected: (propertyId: string, startMs: number, endMs: number) => void;
    /** Phone tap callback; parent decides single-day versus explicit range mode. */
    onMobileCellTap?: CalendarRowProps['onCellClick'];
    /** Disable cell click + drag-open and skip per-cell tooltips (superadmin read-only). */
    canWrite: boolean;
    labelWidth?: number;
    rowHeight?: number;
    mobile?: boolean;
}
/** Empty map constant — passed through as the `ariByDate` default so
 *  CalendarRow's per-day lookups never have to handle `undefined`. Sharing
 *  one instance (rather than `new Map()` per row per render) keeps the
 *  React.memo compare cheap: identical reference → same identity. */
const EMPTY_MAP: Map<string, ChannexAriCurrent['rows'][number]> = new Map();
/** Format `Date` as `YYYY-MM-DD` to match `ChannexAriCurrent.rows[].date`. */
const toIsoDate = (d: Date): string => {
    throw new Error("public-skeleton: not implemented");
};
/**
 * One property's row: a sticky label cell (name + type badge — stays put
 * during horizontal scroll) plus a track of `days.length * dayWidth` rendering
 * one cell per visible day. Each cell shows the per-day ARI state:
 *  - Open with a rate → rate value + currency code on Paper White.
 *  - Stop-sold → Brick tint with diagonal stripe overlay + "STOP" badge.
 *  - No data → muted dash on weekend/muted tint.
 *
 * Click any cell → `onCellClick`. Drag-select across days → `onRangeSelected`
 * on pointerup. Keyboard: Escape cancels an in-flight drag.
 */
function CalendarRow({ property, ariByDate, days, dayWidth, queuedDates, onCellClick, onRangeSelected, onMobileCellTap, canWrite, labelWidth = LABEL_WIDTH_PX, rowHeight = ROW_HEIGHT_PX, mobile = false }: CalendarRowProps) {
    throw new Error("public-skeleton: not implemented");
}
/**
 * Memoized export — keys the compare on shallow-equal props. The parent
 * (`RatesCalendar`) hands each row a memoized `ariByDate` Map keyed on
 * `ariRows`, so a row whose ARI hasn't changed gets skipped even when the
 * rest of the calendar re-renders (zoom, today, socket burst, etc.).
 * `onCellClick` and `onRangeSelected` are stable callbacks from the parent
 * (`useCallback([])` in `BookingsRatesUI`), so they don't churn either.
 */
const CalendarRowMemo = memo(CalendarRow);
export { CalendarRowMemo as CalendarRow };
interface RateCellProps {
    dayWidth: number;
    day: Date;
    isToday: boolean;
    weekend: boolean;
    /** Discriminated union from `deriveCellState` — drives the visual branch. */
    cellKind: CellStateKind;
    /** True when the row carries an operator signal (rate OR closure). Mirrors `DerivedCellState.hasData`. */
    hasData: boolean;
    rate: number | undefined;
    currency: string;
    cellClickHint: string;
    /** Localized "Closed" label, surfaced in the tooltip when the cell has
     *  availability=0. Single source of truth — the previous stop_sell vs
     *  sold_out split was collapsed to one closure state. */
    cellClosedLabel: string;
    /** Localized "Queued" label, surfaced in the tooltip when the cell has
     *  an outbox row in flight. Single source of truth — driven by the
     *  `bookings_rates.cell_queued` key. */
    cellQueuedLabel: string;
    /** True when this cell has at least one outbox row in flight — drives
     *  the Honey Gold "queued" tint + badge. Orthogonal to open/closed:
     *  a cell can be both queued and closed (operator queued a closure
     *  write) or queued and open (operator queued a rate update). */
    isQueued: boolean;
    /** Read-only cells skip the Tooltip wrapper entirely (superadmin view). */
    canWrite: boolean;
    /** Phone mode drops the tooltip and shrinks the value column. */
    mobile?: boolean;
    onCellClick: (e: ReactMouseEvent) => void;
}
/** Single per-day rate cell. Three visual states: closed (Brick + horizontal
 *  stripe + "CLOSED" badge), open+rate (Paper White + bold value),
 *  no-data (muted dash). Closure is driven by `availability === 0` —
 *  the previous stop_sell vs sold_out split was collapsed to this single
 *  signal. */
function RateCell({ dayWidth, day, isToday, weekend, cellKind, hasData, rate, currency, cellClickHint, cellClosedLabel, cellQueuedLabel, isQueued, canWrite, mobile = false, onCellClick }: RateCellProps) {
    throw new Error("public-skeleton: not implemented");
}

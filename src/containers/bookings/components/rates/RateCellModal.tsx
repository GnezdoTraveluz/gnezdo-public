'use client';
import { format, startOfDay } from 'date-fns';
import { CalendarIcon, Loader2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { toast } from 'sonner';
import { enqueueChannexAri, type ChannexAriEnqueueResult } from '@/api/channex/enqueueChannexAri';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Switch } from '@/components/ui/switch';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Can } from '@/lib/rbac/Can';
import { type Role } from '@/lib/rbac/roles';
import { cn } from '@/lib/utils';
import { DEFAULT_RATE_FORM_VALUES, type RateCellFormValues, type RateCellTarget } from './types';
import type { ChannexRatePlan, ChannexRoomType } from '@/api/channex/types';
import type { Property } from '@/api/properties/types';
import type { DateRange } from 'react-day-picker';
interface RateCellModalProps {
    open: boolean;
    onClose: () => void;
    target: RateCellTarget | null;
    property: Property | null;
    initialValues: RateCellFormValues;
    /** Called after a successful save — parent refetches visible range and clears this property's queued state. */
    onSaved: (channexPropertyId?: string) => void | Promise<void>;
    /**
     * Notify the parent that this save produced rows the calendar should
     * paint with the "queued" tint until the next ARI refresh lands. The
     * parent (`BookingsRatesUI`) holds the per-property queued set so the
     * `RateCell` rendering can read it via `CalendarRow`. Called with the
     * `channexPropertyId` and the inclusive ISO date range — every day
     * in `[dateFrom, dateTo]` gets marked. No-op when the BE dedupe'd
     * the save (value already current) or rejected it (`enqueued === 0`).
     */
    onQueued?: (channexPropertyId: string, isoDateFrom: string, isoDateTo: string) => void;
    /**
     * Optimistically merge the just-saved values into the parent's
     * per-property ARI map BEFORE the 5 s refetch fires. Without this,
     * the cell display lags behind the actual saved state by up to 5 s,
     * so re-opening the same cell within that window shows the
     * pre-save `availability` and a toggle from OFF→ON (intending to
     * close) sends the same value that's already in
     * `channex_ari_last_sent` — the BE `applyDedupe` filters it and
     * the operator sees "no changes to push". The merge is
     * fire-and-forget; the eventual refetch (5 s later via `onSaved`)
     * overwrites with the canonical Channex state. Same date range
     * semantics as `onQueued`.
     */
    onOptimistic?: (channexPropertyId: string, isoDateFrom: string, isoDateTo: string, fields: {
        availability?: number;
        rate?: number;
        channexRoomTypeId?: string;
        channexRatePlanId?: string;
    }) => void;
    /** Server-resolved role used for client-neutral status copy. */
    role?: Role;
    /** Whether the selected property's mapping has run Full Sync. Gates the
     *  booking-blocked guard that prevents edits on dates with active bookings. */
    availabilityConfigured?: boolean;
}
/** Inclusive `YYYY-MM-DD` — backend's `AriEnqueueRow.dateFrom/dateTo` both expect this shape. */
const toDateIso = (epochMs: number): string => {
    throw new Error("public-skeleton: not implemented");
};
/** Inverse of `toDateIso` was previously used by the `<input type="date">`
 *  controls. Calendar now drives the date state directly, so no inverse
 *  helper is needed; `toDateIso` is still required by `handleSave` to
 *  submit inclusive YYYY-MM-DD strings to the backend. */
/**
 * Number of calendar days in `[dateFrom, dateTo]` inclusive — used for the
 * "Apply to N days" helper and the date-range subtitle. Mirrors `nights`
 * in `utils/bookingCalendar.ts` but +1 to keep the count inclusive (a
 * single-day edit shows "1 day", not "0 nights").
 */
const daysInclusive = (dateFromMs: number, dateToMs: number): number => {
    throw new Error("public-skeleton: not implemented");
};
/**
 * Module-level cache of `{ ratePlan, roomType }` per `channexPropertyId`
 * for the fallback path (when `property.channexRatePlanId` /
 * `channexRoomTypeId` are not stamped). Rate plans / room types rarely
 * change; a 5-minute TTL covers the typical session lifetime so repeat
 * edits skip the round-trip, while still picking up a backend patch
 * (e.g. via the channex detail page) within a reasonable window.
 *
 * Cache lives at module scope (not in `useRef`) so it survives modal
 * close → reopen cycles without a React state round-trip. The stamps
 * themselves (when present) are always read fresh from the `property`
 * prop — the cache only covers the legacy fallback path.
 */
interface CachedResolution {
    ratePlan: ChannexRatePlan | null;
    roomType: ChannexRoomType | null;
    cachedAt: number;
}
const resolutionFallbackCache = new Map<string, CachedResolution>();
const RESOLUTION_FALLBACK_TTL_MS = 5 * 60 * 1000;
/** Read from the fallback cache when fresh, otherwise return null. */
const readCachedResolution = (channexPropertyId: string): CachedResolution | null => {
    throw new Error("public-skeleton: not implemented");
};
/** Synthesize the minimal `ChannexRatePlan` / `ChannexRoomType` shells the
 *  modal needs from a `Property` whose `channexRatePlanId` /
 *  `channexRoomTypeId` are stamped. The full row is irrelevant to the
 *  modal — it only reads `id` — so we avoid the `/rate_plans` +
 *  `/room_types` round-trip on every open. The stamp is the BE's
 *  authoritative default for the property; equivalent to what
 *  `fetchChannexRatePlans(...).data[0]` returns in the single-plan case
 *  and MORE correct than `[0]` when the property has multiple plans
 *  (the stamp is the configured default, not the first Channex-side row). */
const resolveFromPropertyStamp = (property: Property): {
    ratePlan: ChannexRatePlan | null;
    roomType: ChannexRoomType | null;
} => {
    throw new Error("public-skeleton: not implemented");
};
/**
 * Edit modal for a single ARI cell or a drag-selected range.
 *
 * Resolves the property's single rate plan + room type on open (sourced
 * from `property.channexRatePlanId` / `channexRoomTypeId` for the typical
 * case, or via a per-property cached fetch as a fallback), validates the
 * rate, forwards every entered field through `enqueueChannexAri`, and
 * toasts on success/error. RBAC gates the Save button — managers write,
 * viewers see a disabled button with the "View only" tooltip.
 *
 * Close resets local form state to `DEFAULT_RATE_FORM_VALUES` so the next
 * open re-seeds from the next cell's prefill cleanly.
 */
export function RateCellModal({ open, onClose, target, property, initialValues, onSaved, onQueued, onOptimistic, role, availabilityConfigured = false }: RateCellModalProps) {
    throw new Error("public-skeleton: not implemented");
}

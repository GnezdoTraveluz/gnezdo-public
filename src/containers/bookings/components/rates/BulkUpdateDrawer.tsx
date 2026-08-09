'use client';
import { format, startOfDay } from 'date-fns';
import { CalendarIcon, Loader2, SlidersHorizontal } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { toast } from 'sonner';
import { enqueueChannexAri, type AriEnqueueRow, type ChannexAriEnqueueResult } from '@/api/channex/enqueueChannexAri';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Sheet, SheetContent, SheetFooter, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Switch } from '@/components/ui/switch';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Can } from '@/lib/rbac/Can';
import { cn } from '@/lib/utils';
import { DEFAULT_BULK_FORM_VALUES, type BulkUpdateFormValues, type BulkUpdatePerPropertyValues } from './types';
import type { Property } from '@/api/properties/types';
import type { DateRange } from 'react-day-picker';
interface BulkUpdateDrawerProps {
    open: boolean;
    onClose: () => void;
    /** Linked properties targeted by this batch — the hook has already dropped unlinked rows. */
    properties: Property[];
    initialValues: BulkUpdateFormValues;
    /** Called after a successful save — the parent refetches the visible range and bumps the outbox token. */
    onSaved: () => void | Promise<void>;
}
/** Inclusive `YYYY-MM-DD` — backend's `AriEnqueueRow.dateFrom/dateTo` both expect this shape. Mirrors `RateCellModal.toDateIso`. */
const toDateIso = (epochMs: number): string => {
    throw new Error("public-skeleton: not implemented");
};
/** Per-property resolution of the Channex rate plan and room type.
 *  Both live on the property object as `channexRatePlanId` /
 *  `channexRoomTypeId` — there is no separate `rate_plans` /
 *  `room_types` collection. The IDs are the wire identifiers; the
 *  shape is minimal because the call site only needs the IDs to
 *  populate the ARI row. (See CLAUDE.md / CHANNEX_RULES.md §10.) */
interface PropertyResolution {
    channexRatePlanId: string;
    channexRoomTypeId: string | null;
}
interface PropertyBulkFormProps {
    property: Property;
    block: BulkUpdatePerPropertyValues;
    onChange: <K extends keyof BulkUpdatePerPropertyValues>(key: K, value: BulkUpdatePerPropertyValues[K]) => void;
}
/**
 * Shared `Popover + Calendar` pair for a date range. Extracted from the
 * drawer-wide range (lines 644-733) so the per-property sub-form can
 * reuse the exact same UX without duplicating ~80 lines of trigger +
 * calendar markup. Caller owns its own `<Label>` / hint row layout — the
 * helper is just the two-button trigger + the calendar dropdown.
 */
interface DateRangePopoverFieldProps {
    dateFrom: number | null;
    dateTo: number | null;
    onChange: (from: number | null, to: number | null) => void;
    fromId: string;
    toId: string;
    fromLabel: string;
    toLabel: string;
}
function DateRangePopoverField({ dateFrom, dateTo, onChange, fromId, toId, fromLabel, toLabel }: DateRangePopoverFieldProps) {
    throw new Error("public-skeleton: not implemented");
}
/**
 * Per-property sub-form inside the bulk drawer. Extracted as its own
 * component so `useId()` calls live in a stable hook order regardless of
 * how many properties are selected. Same field set as `RateCellModal`:
 * rate + block bookings toggle + min/max stay + CTA/CTD — no separate
 * availability input (whole-apartment: availability = 1, or 0 when stopSell).
 */
function PropertyBulkForm({ property, block, onChange }: PropertyBulkFormProps) {
    throw new Error("public-skeleton: not implemented");
}
/**
 * Outbox-backed bulk-update drawer for one or many linked properties.
 *
 * Per-property form: each selected property has its OWN rate + restriction
 * block so an operator can apply different pricing/restrictions across
 * properties in a single submit. Mirrors `RateCellModal` for the per-row
 * write path — same date picker shell, same `enqueueChannexAri` outbox
 * wrapper, same `parked` / `retried` / `zeroReason` toast branches. The
 * only shared field is the date range; every restriction/rate input is
 * per-property.
 *
 * Field set per property (mirrors `RateCellFormValues` 1:1):
 *   - rate (cents)
 *   - minStay (single input, spread to BOTH minStayArrival + minStayThrough
 *     at submit — same single-source-of-truth model as the cell modal)
 *   - maxStay
 *   - stopSell (block bookings — maps to availability: 0 / 1)
 *   - closedToArrival
 *   - closedToDeparture
 *
 * No `availability` input — the property is whole-apartment so availability
 * is implicitly `1` (open) and `0` (closed via stopSell). The cell modal
 * maps the toggle the same way at submit.
 *
 * RBAC gates the Apply button with the same `<Can>` + tooltip pattern
 * used in `RateCellModal`. `inFlightRef` guards against the documented
 * race at `RateCellModal.tsx:242` — a double-click that starts two
 * concurrent save passes — by setting the flag BEFORE the spinner state
 * is checked against it.
 */
export function BulkUpdateDrawer({ open, onClose, properties, initialValues, onSaved }: BulkUpdateDrawerProps) {
    throw new Error("public-skeleton: not implemented");
}

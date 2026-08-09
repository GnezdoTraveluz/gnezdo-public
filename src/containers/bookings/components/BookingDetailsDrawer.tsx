'use client';
import { ChevronDown } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetFooter, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { ChannelSourceLabel } from '@/containers/channex/components/ChannelSourceLabel';
import { useLocale } from '@/hooks/useLocale';
import { useCan } from '@/lib/rbac/useCan';
import { cn } from '@/lib/utils';
import { nights } from '../utils/bookingCalendar';
import { PAYMENT_STATUS_META, STATUS_META, bookingStatusValues } from '../utils/bookingStatus';
import { fmtCurrency, fmtDateRange } from '../utils/fmt';
import type { DetailsTarget } from '../types';
import type { Booking, BookingStatus, PaymentStatus } from '@/api/bookings/types';
import type { Property } from '@/api/properties/types';
interface DetailSectionProps {
    title: string;
    children: React.ReactNode;
}
function DetailSection({ title, children }: DetailSectionProps) {
    throw new Error("public-skeleton: not implemented");
}
function DetailRow({ label, value, numeric }: {
    label: string;
    value: React.ReactNode;
    numeric?: boolean;
}) {
    throw new Error("public-skeleton: not implemented");
}
/** Hero block — the dates of the stay, set above the section stack as the
 *  drawer's primary subject. No card chrome; the type itself carries weight. */
function StayHero({ booking, locale }: {
    booking: Booking;
    locale?: string;
}) {
    throw new Error("public-skeleton: not implemented");
}
/** Stat-card for the financials. Forest-tinted surface so the total reads
 *  as the most consequential figure in the drawer; conversion context sits
 *  beneath the headline when display currency differs from booking. */
function FinancesStat({ booking, displayCurrency, convert, locale, paymentStatusBadge }: {
    booking: Booking;
    displayCurrency?: string;
    convert?: (amount: number, from: string, to: string) => number;
    locale?: string;
    paymentStatusBadge: React.ReactNode;
}) {
    throw new Error("public-skeleton: not implemented");
}
/** Quoted callout for free-form notes — visually distinct from card
 *  chrome so the eye doesn't treat them as structured data. */
function NotesCallout({ notes, fallback }: {
    notes?: string;
    fallback: string;
}) {
    throw new Error("public-skeleton: not implemented");
}
/**
 * Smart default transition per current state. `null` means the state is
 * terminal (no obvious next step) — render an overflow-only affordance
 * with no primary CTA so the operator still sees all alternatives via
 * the dropdown.
 *
 *   pending      → confirmed
 *   confirmed    → checked_in
 *   checked_in   → checked_out
 *   checked_out  → terminal
 *   cancelled    → terminal
 *   no_show      → terminal
 */
const NEXT_BOOKING_TRANSITION: Partial<Record<BookingStatus, BookingStatus>> = {
    pending: 'confirmed',
    confirmed: 'checked_in',
    checked_in: 'checked_out'
};
/**
 * Smart default transition per payment state.
 *
 *   pending → paid
 *   paid    → terminal
 *   failed  → paid (operator override)
 */
const NEXT_PAYMENT_TRANSITION: Partial<Record<PaymentStatus, PaymentStatus>> = {
    pending: 'paid',
    failed: 'paid'
};
/** OTA channels whose bookings are written by `upsertBookingFromChannex` and
 *  must be treated as read-only — operator edits would be overwritten on the
 *  next channel sync. Mirrors the BE's source enum for OTA names. */
const OTA_SOURCES = new Set([
    'bookingcom',
    'airbnb',
    'expedia',
    'agoda',
    'ostrovok',
    'hotelscom',
    'hostelworld',
    'googlehotel',
    'tripadvisor',
    'trip',
    'ctrip',
    'despegar',
    'vrbo',
    'hrs'
]);
const isOtaBooking = (source: string | undefined): boolean => typeof source === 'string' && OTA_SOURCES.has(source.toLowerCase());
/**
 * Status-as-row: current state pinned on the left (semantic palette),
 * primary CTA (the most-likely next state) on the right + a chevron that
 * opens an overflow menu of every other valid state. Replaces the old
 * 3-or-6-button row which scrolled the eye across equal-weight options
 * and forced the operator to mentally rank them.
 *
 * The primary CTA is hidden when the current state has no good next step
 * (terminal states); the chevron is always present so the operator can
 * still flip the row to any other state if needed.
 */
function StatusRow<K extends string>({ label, glyph, currentLabel, currentClassName, primaryNext, primaryLoading, isCurrent, primaryLabel, primaryToneClassName, otherOptions, canWrite, isAnyPending, getOptionLabel, onSelect }: {
    label: string;
    glyph: string | undefined;
    currentLabel: string;
    currentClassName: string;
    primaryNext: K | null;
    primaryLoading: boolean;
    isCurrent: (k: K) => boolean;
    primaryLabel: string | null;
    primaryToneClassName: string | null;
    otherOptions: readonly K[];
    canWrite: boolean;
    isAnyPending: boolean;
    /** Resolves an option key to its localized label (i18n lives in the parent). */
    getOptionLabel: (k: K) => string;
    onSelect: (k: K) => void;
}) {
    throw new Error("public-skeleton: not implemented");
}
/**
 * Fast-action panel for booking status + payment status. Replaces the
 * 9-button grid with two compact rows: each row shows the current state
 * on the left and the most-likely next state as a primary CTA on the
 * right, with a chevron that opens an overflow menu of every other state.
 *
 * The 9-button layout scrolled the eye across equal-weight options and
 * forced the operator to mentally rank them. The row-per-axis layout
 * reads as "now → next" — one glance tells you what's happening and what
 * will happen on click.
 */
function FastActionsSection({ booking, canWrite, pendingField, onPatch }: {
    booking: Booking;
    canWrite: boolean;
    pendingField: 'status' | 'paymentStatus' | null;
    onPatch: (patch: {
        status?: BookingStatus;
        paymentStatus?: PaymentStatus;
    }) => void;
}) {
    throw new Error("public-skeleton: not implemented");
}
interface BookingDetailsDrawerProps {
    target: DetailsTarget;
    propertyMap: Map<string, Property>;
    /** Currently running mutating op (cancel or delete). `null` when idle —
     *  only the running button shows a loader, so Edit and Delete don't
     *  block each other. */
    pending: 'cancel' | 'delete' | null;
    /** Which status field the parent's optimistic patch is currently flipping
     *  — `null` when idle. Drives the loader on the in-flight button only. */
    pendingField: 'status' | 'paymentStatus' | null;
    /** Display currency — when set, prices convert from `booking.currency`. */
    displayCurrency?: string;
    convert?: (amount: number, from: string, to: string) => number;
    onClose: () => void;
    onEdit: (booking: Booking) => void;
    onCancel: (booking: Booking) => void;
    onDelete: (booking: Booking) => void;
    /** Fast-action patch — flips a single status field without opening the form. */
    onPatch: (id: string, patch: {
        status?: BookingStatus;
        paymentStatus?: PaymentStatus;
    }) => void;
}
/**
 * Read-only booking summary drawer. Edit routes to `BookingFormDrawer` (edit
 * mode) via `onEdit`; Cancel patches `status: 'cancelled'`; Delete removes
 * the booking after an `AlertDialog` confirmation, mirroring `DeleteDialog`
 * in `containers/properties/components/`.
 */
export function BookingDetailsDrawer({ target, propertyMap, pending, pendingField, displayCurrency, convert, onClose, onEdit, onCancel, onDelete, onPatch }: BookingDetailsDrawerProps) {
    throw new Error("public-skeleton: not implemented");
}

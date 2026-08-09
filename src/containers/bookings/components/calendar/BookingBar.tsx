'use client';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { ChannelSourceLabel } from '@/containers/channex/components/ChannelSourceLabel';
import { cn } from '@/lib/utils';
import { nights } from '../../utils/bookingCalendar';
import { STATUS_META } from '../../utils/bookingStatus';
import { fmtDateRange } from '../../utils/fmt';
import type { Booking } from '@/api/bookings/types';
import type { KeyboardEvent, MouseEvent } from 'react';
interface BookingBarProps {
    booking: Booking;
    /** Pixel offset/width already clamped to the visible range by the caller. */
    leftPx: number;
    widthPx: number;
    /** Whether the booking's true start/end extend past the visible window on that edge — draws a "continues" affordance instead of a hard edge. */
    continuesBefore: boolean;
    continuesAfter: boolean;
    onClick: (booking: Booking) => void;
}
/** OTA channels — bookings written by the channel sync, not the operator.
 *  Mirrors the set in `BookingDetailsDrawer.tsx`. Duplicated locally
 *  (rather than promoted to a shared util) because the calendar + drawer
 *  are the only two consumers; once a third surface needs it, lift to
 *  `containers/bookings/utils/ota.ts`. */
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
/** Channel initials for the OTA badge. Two/three letters, uppercased,
 *  chosen to read as a recognizable channel shorthand at 10px. */
const CHANNEL_INITIALS: Record<string, string> = {
    bookingcom: 'BC',
    airbnb: 'AB',
    expedia: 'EX',
    agoda: 'AG',
    ostrovok: 'OS',
    hotelscom: 'HC',
    hostelworld: 'HW',
    googlehotel: 'GH',
    tripadvisor: 'TA',
    trip: 'TR',
    ctrip: 'CT',
    despegar: 'DE',
    vrbo: 'VR',
    hrs: 'HRS'
};
const getChannelInitials = (source: string | undefined): string => {
    throw new Error("public-skeleton: not implemented");
};
/**
 * A single booking pill on the timeline. Colored by status, labeled with the
 * guest name (+ nights when there's room), and clickable to open the details
 * drawer. Clicks stop propagation so they don't fall through to the row's
 * empty-cell create handler. When a stay extends beyond the visible range, a
 * chevron + gradient fade replaces the rounded edge on that side so the cut
 * is visible instead of silently clipped.
 *
 * **Source differentiation is shape + leading badge, never color.** Two
 * signals stack so the operator can identify channel-sourced bookings
 * with one glance and answer "which channel?" without opening the drawer:
 *
 *   - **Offline**: rounded-full pill, status-driven glyph (✓/⚠/etc) at the
 *     leading edge, chevron continues on the clipped edge.
 *   - **OTA**: rounded-md rectangle (6px radius — visibly distinct from
 *     the pill), leading **channel-initials badge** in Paper White on
 *     Forest (3-letter monospace, high contrast against the status fill),
 *     no chevron (rectangle doesn't blend with the chevron affordance).
 *
 * The status-driven background stays identical across both — color is
 * reserved for state, not source.
 */
export function BookingBar({ booking, leftPx, widthPx, continuesBefore, continuesAfter, onClick }: BookingBarProps) {
    throw new Error("public-skeleton: not implemented");
}

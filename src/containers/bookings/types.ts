import type { Booking, BookingStatus } from '@/api/bookings/types';
import type { Property } from '@/api/properties/types';

export type BookingsView = 'calendar' | 'list';

export interface BookingFilters {
    status: BookingStatus[];
    propertyId?: string;
    /** Unix epoch milliseconds, inclusive check-in lower bound. */
    checkInFrom?: number;
    /** Unix epoch milliseconds, inclusive check-in upper bound. */
    checkInTo?: number;
    customer?: string;
    propertyType?: string;
    region?: string;
    source?: string;
}

/** Booking currently shown in the read-only details drawer, or `null` when closed. */
export type DetailsTarget = Booking | null;

/**
 * Create/edit target for `BookingFormDrawer`. `prefill` seeds a create-mode
 * form opened from an empty calendar cell/drag (`onCreateAt`); `booking`
 * seeds edit mode. `null` closes the drawer.
 */
export type FormTarget = {
    mode: 'create' | 'edit';
    booking?: Booking;
    prefill?: { propertyId?: string; dates?: { start: number; end: number } };
} | null;

/**
 * Contract between `BookingsUI` (owns filters/viewport state, data fetching,
 * socket sync) and the calendar renderer. Mobile keeps all property rows but
 * switches to compact touch-safe metrics and cell taps instead of drag-create.
 */
export interface BookingsCalendarProps {
    /** Rows to render — already filtered by the active property/type/region filters. */
    properties: Property[];
    /** Bookings within the visible range — already filtered by status/customer/property. */
    bookings: Booking[];
    /** Epoch ms — start of the visible window. */
    rangeStart: number;
    /** Epoch ms — end of the visible window (exclusive). */
    rangeEnd: number;
    /** Pixels per day (zoom level). */
    dayWidth: number;
    loading?: boolean;
    onBookingClick: (booking: Booking) => void;
    /** Empty cell click or drag-select on a property row → open create form prefilled with this range. */
    onCreateAt: (propertyId: string, startMs: number, endMs: number) => void;
    /** Phone cell tap — first tap arms a range; second tap commits it. Parent decides single-day vs range based on `rangeMode`. */
    onMobileCellTap?: (propertyId: string, dateMs: number) => void;
    /** Prev/next window navigation. Mobile callers may advance by one week. */
    onNavigate: (direction: -1 | 1) => void;
    /** Recenter the viewport on today. */
    onToday: () => void;
    /** Explicit viewport bounds change (e.g. jumping to a specific month). */
    onRangeChange: (startMs: number, endMs: number) => void;
    /** Zoom level change (px/day). */
    onZoom: (dayWidth: number) => void;
    /** Disable drag-to-create, row-label "+" button, and hover-affordance overlay (superadmin read-only). */
    canWrite: boolean;
    /** Presentation mode selected by the bookings container. */
    presentation?: 'desktop' | 'mobile-all-properties';
    /** Optional layout metrics; defaults follow presentation. */
    labelWidth?: number;
    rowHeight?: number;
}

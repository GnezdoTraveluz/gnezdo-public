import { type BookingStatus, type PaymentStatus } from '@/api/bookings/types';

export const bookingStatusValues: readonly BookingStatus[] = ['confirmed', 'pending', 'cancelled', 'checked_in', 'checked_out', 'no_show'];

export interface BookingStatusMeta {
    /** i18n key under the `bookings` namespace, e.g. `bookings.status_confirmed`. */
    labelKey: string;
    /** Classes for a `<Badge>`-style pill (background/text/border). */
    badgeClassName: string;
    /** Classes for a solid calendar bar. */
    barClassName: string;
    /** Classes for a small status dot. */
    dotClassName: string;
    /**
     * Single-character leading glyph used to disambiguate states that share
     * a colour family but mean different things operationally — `cancelled`
     * vs `no_show` both render Brick, so the glyph is the only on-bar
     * differentiator when the label is truncated below 90px. Undefined for
     * states whose colour already uniquely identifies them.
     */
    leadingGlyph?: string;
    /** Pattern variant for the calendar bar fill. Undefined = solid fill. */
    barPattern?: 'striped';
}

/**
 * Shared status pill class pairs — every status (booking + payment) that
 * signals the same operational state reuses the same tint. Avoids drifting
 * the same recipe across multiple `STATUS_META` entries (e.g. `confirmed`
 * and `paid` both want the forest-on-forest pill).
 */
const STATE = {
    /** Confirmation / success — Forest Floor (primary) on a 12% Forest tint with a stronger border. */
    confirmed: 'bg-primary/12 text-primary border-primary/40',
    /** Awaiting action — Honey Gold (cta) on a 18% cta tint. */
    pending: 'bg-cta/18 text-cta-hover border-cta/50',
    /** Operational mid-state — Fern (secondary) on a 14% Fern tint with a stronger border so it doesn't read as "another green" next to confirmed. */
    inProgress: 'bg-secondary/14 text-secondary border-secondary/40',
    /** Settled / informational — neutral muted. */
    settled: 'bg-muted text-muted-foreground border-border',
    /** Failure / destructive — Brick on a 12% Brick tint with a stronger border. */
    destructive: 'bg-destructive/12 text-destructive border-destructive/40',
    /** Failure / no-show — same destructive palette as cancelled PLUS a faint diagonal stripe so they never read as the same state. */
    noShow: 'bg-destructive/12 text-destructive border-destructive/40 bg-[repeating-linear-gradient(45deg,transparent,transparent_4px,rgba(181,67,67,0.10)_4px,rgba(181,67,67,0.10)_8px)]'
} as const;

/** Solid bar/dot color per state — same axis as `STATE` for the pill. */
const STATE_BAR = {
    confirmed: 'bg-primary',
    pending: 'bg-cta',
    inProgress: 'bg-secondary',
    settled: 'bg-muted-foreground',
    destructive: 'bg-destructive',
    noShow: 'bg-destructive'
} as const;

export const STATUS_META: Record<BookingStatus, BookingStatusMeta> = {
    confirmed: {
        labelKey: 'status_confirmed',
        badgeClassName: STATE.confirmed,
        barClassName: STATE_BAR.confirmed,
        dotClassName: STATE_BAR.confirmed,
        leadingGlyph: '✓'
    },
    pending: {
        labelKey: 'status_pending',
        badgeClassName: STATE.pending,
        barClassName: STATE_BAR.pending,
        dotClassName: STATE_BAR.pending,
        leadingGlyph: '◷'
    },
    cancelled: {
        labelKey: 'status_cancelled',
        badgeClassName: STATE.destructive,
        barClassName: STATE_BAR.destructive,
        dotClassName: STATE_BAR.destructive,
        leadingGlyph: '✕'
    },
    checked_in: {
        labelKey: 'status_checked_in',
        badgeClassName: STATE.inProgress,
        barClassName: STATE_BAR.inProgress,
        dotClassName: STATE_BAR.inProgress,
        leadingGlyph: '↘'
    },
    checked_out: {
        labelKey: 'status_checked_out',
        badgeClassName: STATE.settled,
        barClassName: STATE_BAR.settled,
        dotClassName: STATE_BAR.settled,
        leadingGlyph: '↗'
    },
    no_show: {
        labelKey: 'status_no_show',
        badgeClassName: STATE.noShow,
        barClassName: STATE_BAR.noShow,
        dotClassName: STATE_BAR.noShow,
        leadingGlyph: '⚠',
        barPattern: 'striped'
    }
};

export interface PaymentStatusMeta {
    labelKey: string;
    badgeClassName: string;
}

/** Visual + label metadata per payment status (paid/pending/failed). */
export const PAYMENT_STATUS_META: Record<PaymentStatus, PaymentStatusMeta> = {
    paid: {
        labelKey: 'payment_paid',
        badgeClassName: STATE.confirmed
    },
    pending: {
        labelKey: 'payment_pending',
        badgeClassName: STATE.pending
    },
    failed: {
        labelKey: 'payment_failed',
        badgeClassName: STATE.destructive
    },
    refunded: {
        labelKey: 'payment_refunded',
        badgeClassName: STATE.noShow
    }
};

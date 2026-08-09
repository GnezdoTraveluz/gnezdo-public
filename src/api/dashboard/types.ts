/**
 * Wire-shape mirrors of the analytics service response.
 * The backend returns `{ meta, type, data }` where `data` shape depends on `type`.
 * Keep these aligned with `gnezdo-back/src/services/analytics/analytics.schema.ts`.
 */

import type { CurrencyType } from '@/types';

/* -------------------------------- New shared types -------------------------------- */

export type CurrencyDisplay = { currency: string; amount: number };

export type DailyBookingPoint = {
    date: string;
    bookings: number;
    paidBookings: number;
    stayBookings: number;
    roomNights: number;
    cancelled: number;
    noShow: number;
};

export type SharePoint = { date: string; percentage: number };

export type LeadTimeByChannelPoint = {
    channelId: string;
    channelName: string;
    averageLeadTime: number;
    medianLeadTime: number;
};

export type BookingListItem = {
    bookingId: string;
    guestName: string;
    email: string;
    phone: string;
    propertyName: string;
    propertyId: string;
    checkIn: number;
    checkOut: number;
    nights: number;
    status: string;
    source: string;
    totalPrice: number;
    currency: string;
    paymentStatus: string;
    leadDays: number;
    channel: string;
    createdAt: number;
    roomTypeId?: string;
    ratePlanId?: string;
};

export type BookingListData = { bookings: BookingListItem[]; total?: number; limit?: number; truncated?: boolean };

export type Period = 'today' | 'last7days' | 'last30days' | 'this_week' | 'last_week' | 'this_month' | 'last_month' | 'last_3_months' | 'all' | 'custom';

export type Trend = 'up' | 'down' | 'flat';

export interface TrendPoint {
    value: number;
    comparison: number;
    percent: number;
    trend: Trend;
}

export interface OccupancyPoint {
    value: number;
    comparison: number;
    delta: number;
    trend: Trend;
}

export interface AnalyticsSummary {
    revenue: TrendPoint;
    occupancy: OccupancyPoint;
    checkIns: number;
    checkInsToday?: number;
    unreadMessages?: number;
}

export interface TrendSeriesPoint {
    date: string;
    timestamp: number;
    revenue: number;
    bookings: number;
    properties?: Array<{ propertyId: string; propertyName: string }>;
    bookingRefs?: Array<{ bookingId: string; startDate: number; totalPrice: number; currency: string }>;
}

export type AnalyticsMeta = {
    period: string;
    startDate: number;
    endDate: number;
    role: string;
    generatedAt: number;
    displayCurrency?: string;
};

export type AnalyticsResponseMeta = {
    period?: string;
    startDate?: number;
    endDate?: number;
    role?: string;
    generatedAt?: string;
    displayCurrency?: string;
};

export interface AnalyticsResponse<T = unknown> {
    meta?: AnalyticsMeta;
    type: string;
    data: T;
}

export interface ScheduleItem {
    bookingId: string;
    guestName: string;
    propertyId: string;
    propertyName: string;
    city?: string;
    time: string;
    source?: string;
    currency: string;
    totalPrice: number;
    occupancy: {
        adults: number;
        children?: number;
        infants?: number;
    };
}

export interface TodayScheduleData {
    checkIns: ScheduleItem[];
    checkOuts: ScheduleItem[];
}

export interface PlatformStats {
    totalUsers: number;
    totalProperties: number;
    activeProperties: number;
    totalBookings: number;
    totalRevenue: number;
    pendingProperties: number;
}

export interface NamedCountItem {
    label: string;
    value: number;
}

export interface SourceMixItem {
    source: string;
    count: number;
    revenue: number;
}

export interface ActivityItem {
    bookingId: string;
    type: 'booking.created' | 'booking.updated';
    guestName: string;
    propertyId: string;
    propertyName: string;
    totalPrice: number;
    currency: string;
    status: string;
    createdAt: number;
}

/* -------------------------------------------------------------------------- */
/* Reports-specific analytics shapes (mirror archive `reports.tsx` UI needs). */
/* Driven by analytics-service `type` queries:                                */
/*   - revenue-report  → RevenueReport                                        */
/*   - channel-report  → ChannelReportRow[]                                   */
/*   - property-report → PropertyReportRow[]                                  */
/*   - guest-report    → GuestReport                                          */
/* -------------------------------------------------------------------------- */

/** Coin primitive — `{ currency, amount }`. Returned by 3 of the 4 reports. */
export interface CurrencyAmount {
    currency: string;
    amount: number;
}

export type RevenuePreviousPeriod = {
    totalRevenue: CurrencyAmount[];
    totalBookings: number;
    adr: number;
    occupancyRate: number;
    cancellationRate?: number;
    noShowRate?: number;
    alos?: number;
    currencyDisplay?: CurrencyDisplay;
};

export type ChannelPreviousPeriod = {
    bookings: number;
    revenue: CurrencyAmount[];
};

export type PropertyPreviousPeriod = {
    bookings: number;
    revenue: CurrencyAmount[];
    occupancyRate: number;
};

/**
 * One day in `RevenueReport.dailyData` — paid revenue broken down by
 * booking `source`. Keys mirror the backend `bookings.source` enum
 * (`telephone | website | email | walk-in | other`) so the stacked
 * area chart on the Overview tab reads directly.
 */
export interface RevenueDailyPoint {
    date: string;
    telephone: number;
    website: number;
    email: number;
    'walk-in': number;
    other: number;
}

/** Headline metrics for the Reports Overview tab. */
export interface RevenueReport {
    totalRevenue: CurrencyAmount[];
    totalBookings: number;
    adr: number;
    occupancyRate: number;
    dailyData: RevenueDailyPoint[];
    /**
     * Period-over-period comparison snapshot. Optional — the analytics
     * service may not populate these until the backend adds `compareWithPrev`
     * support. When present, the Overview tab renders a trend chip + sparkline
     * via the shared `KpiCard`. Shape mirrors `AnalyticsSummary` so the same
     * `TrendPoint` / `OccupancyPoint` types drive both Dashboard and Reports.
     */
    revenueTrend?: TrendPoint;
    bookingsTrend?: TrendPoint;
    occupancyTrend?: OccupancyPoint;
    previousPeriod?: RevenuePreviousPeriod;
    alos?: number;
    cancellationRate?: number;
    noShowRate?: number;
    leadTimeAvg?: number;
    leadTimeMedian?: number;
    dailyBookingsCount?: DailyBookingPoint[];
    /**
     * Per-bucket distribution of lead-time (days from booking creation to
     * check-in). Backed by the analytics service's lead-time bucketing —
     * boundaries `[0, 1, 7, 14, 30, 60, 1000]` with labels
     * `['Same day', '1-6', '7-13', '14-29', '30-59', '60+']`. Drives the
     * `LeadTimeDistributionChart` on the Overview tab.
     */
    leadTimeDistribution?: Array<{ bucket: string; count: number }>;
    currencyDisplay?: CurrencyDisplay;
}

/** One row of the Channels tab table. */
export interface ChannelReportRow {
    channelId: string;
    channelName: string;
    bookings: number;
    revenues: CurrencyAmount[];
    percentage: number;
    roomNights?: number;
    netRevenue?: CurrencyAmount[];
    netRevenueDisplay?: CurrencyDisplay;
    commissionAmount?: CurrencyAmount[];
    commissionAmountDisplay?: CurrencyDisplay;
    commissionKnown?: boolean;
    averageLeadTime?: number;
    medianLeadTime?: number;
    cancellationRate?: number;
    adr?: number;
    previousPeriod?: ChannelPreviousPeriod;
    shareByDay?: SharePoint[];
    currencyDisplay?: CurrencyDisplay;
}

/** One row of the Properties tab table. */
export interface PropertyReportRow {
    propertyId: string;
    propertyName: string;
    bookings: number;
    revenues: CurrencyAmount[];
    occupancyRate: number;
    roomNights?: number;
    netRevenue?: CurrencyAmount[];
    netRevenueDisplay?: CurrencyDisplay;
    averageLeadTime?: number;
    medianLeadTime?: number;
    cancellationRate?: number;
    alos?: number;
    adr?: number;
    previousPeriod?: PropertyPreviousPeriod;
    currencyDisplay?: CurrencyDisplay;
}

export type TopGuest = {
    guestEmail: string;
    guestName: string;
    bookings: number;
    totalSpend: CurrencyAmount[];
    firstStay: number;
    lastStay: number;
    currency?: string;
};

/** Aggregated guest analytics for the Guests tab. */
export interface GuestReport {
    repeatVsNew: { repeat: number; new: number };
    topCountries: { country: string; count: number }[];
    avgLengthOfStay: number;
    repeatSharePct?: number;
    newSharePct?: number;
    avgSpendPerGuest?: number;
    avgSpendCurrency?: string;
    totalGuests?: number;
    topGuests?: TopGuest[];
    losDistribution?: Array<{ bucket: string; count: number; sharePct: number }>;
    leadTimeByChannel?: LeadTimeByChannelPoint[];
    topCountriesByRevenue?: Array<{ country: string; revenue: CurrencyAmount[] }>;
    previousPeriod?: { repeatVsNew: { repeat: number; new: number }; avgLengthOfStay: number };
}

export interface AnalyticsQueryInput {
    period?: Period;
    groupBy?: 'day' | 'week' | 'month';
    /**
     * When true, the analytics service should include a period-over-period
     * comparison snapshot in its response. Optional + ignored by backends
     * that don't implement it; the consumer should treat the trend fields
     * as possibly-undefined regardless of what was requested.
     */
    compareWithPrev?: boolean;
    startDate?: number;
    endDate?: number;
    limit?: number;
    currency?: CurrencyType;
    /**
     * F3 — selected-property scope. Mirrors the `selectedPropertyId`
     * cookie on the FE. When set, every booking-level analytics widget
     * scopes its $match to that single property; aggregate-by-property
     * widgets (revenue-by-property, platform-stats) collapse to a single
     * row. Ignored on backend paths that don't implement it.
     */
    propertyId?: string;
}

/** Input for fetchers that only need a display currency (no period/limit). */
export interface CurrencyInput {
    currency?: CurrencyType;
    /**
     * F3 — selected-property scope. Mirrors the `selectedPropertyId`
     * cookie on the FE. Optional + ignored by backend paths that don't
     * implement it.
     */
    propertyId?: string;
}

import type { AnalyticsResponse, BookingListData, ChannelReportRow, GuestReport, PropertyReportRow, RevenueReport } from '@/api/dashboard/types';

/**
 * SSR-fetched initial data for the Reports page. Each field is independently
 * `tolerant()`-ed in `page.tsx` so a single fetcher failure doesn't blank
 * the whole page.
 */
export interface ReportsInitialData {
    revenueReport?: AnalyticsResponse<RevenueReport> | null;
    channelReport?: AnalyticsResponse<ChannelReportRow[]> | null;
    propertyReport?: AnalyticsResponse<PropertyReportRow[]> | null;
    guestReport?: AnalyticsResponse<GuestReport> | null;
    bookingsList?: AnalyticsResponse<BookingListData> | null;
}

/**
 * Active reports tabs. The `finance` tab was a placeholder and is hidden
 * until the Finance module ships — re-introduce the union member + a
 * `<TabsContent value="finance">` block in `ReportsContainer` when ready.
 */
export type ReportsTab = 'overview' | 'channels' | 'properties' | 'guests';

export const REPORTS_TABS: ReportsTab[] = ['overview', 'channels', 'properties', 'guests'];

/**
 * Single currency -> primary cell for KPI rendering. When `totalRevenue`
 * contains multiple currencies the archive shows a stacked list; ADR
 * becomes an em-dash because the metric is undefined across currencies.
 */
export const isSingleCurrency = (length: number | undefined): boolean => typeof length === 'number' && length === 1;

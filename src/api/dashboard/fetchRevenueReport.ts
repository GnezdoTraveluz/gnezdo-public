'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { apiServices } from '../services';
import type { AnalyticsQueryInput, AnalyticsResponse, RevenueReport } from './types';
/**
 * Server-side fetcher for the analytics `revenue-report` widget.
 *
 * Returns headline metrics (total revenue per currency, ADR, occupancy,
 * period total bookings) plus a per-day breakdown for the channel-dynamics
 * stacked area chart on the Reports Overview tab.
 *
 * Pass `compareWithPrev: true` to ask the backend for a period-over-period
 * snapshot (populates `revenueTrend` / `bookingsTrend` / `occupancyTrend`).
 * Backends that don't honour the flag will simply omit the trend fields —
 * the UI degrades to no-trend rendering without crashing.
 */
export const fetchRevenueReport = async ({ period = 'last30days', startDate, endDate, currency, compareWithPrev, propertyId }: AnalyticsQueryInput = {}): Promise<AnalyticsResponse<RevenueReport>> => {
    throw new Error("public-skeleton: not implemented");
};

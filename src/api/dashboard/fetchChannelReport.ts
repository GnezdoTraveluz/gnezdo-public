'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { apiServices } from '../services';
import type { AnalyticsQueryInput, AnalyticsResponse, ChannelReportRow } from './types';
/**
 * Server-side fetcher for the analytics `channel-report` widget.
 *
 * Returns one row per booking source (Airbnb, Booking, Ostrovok, Direct, …)
 * with booking count, revenue per currency, and revenue share percentage.
 * Powers the Channels tab table.
 */
export const fetchChannelReport = async ({ period = 'last30days', startDate, endDate, currency, propertyId }: AnalyticsQueryInput = {}): Promise<AnalyticsResponse<ChannelReportRow[]>> => {
    throw new Error("public-skeleton: not implemented");
};

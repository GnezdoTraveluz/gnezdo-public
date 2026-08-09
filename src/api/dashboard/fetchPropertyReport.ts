'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { apiServices } from '../services';
import type { AnalyticsQueryInput, AnalyticsResponse, PropertyReportRow } from './types';
/**
 * Server-side fetcher for the analytics `property-report` widget.
 *
 * Returns one row per property with booking count, revenue per currency,
 * and occupancy rate. Powers the Properties tab table.
 */
export const fetchPropertyReport = async ({ period = 'last30days', startDate, endDate, currency, propertyId }: AnalyticsQueryInput = {}): Promise<AnalyticsResponse<PropertyReportRow[]>> => {
    throw new Error("public-skeleton: not implemented");
};

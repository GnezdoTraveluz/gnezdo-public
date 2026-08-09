'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { apiServices } from '../services';
import type { AnalyticsQueryInput, AnalyticsResponse, AnalyticsSummary } from './types';
export const fetchSummary = async ({ period = 'last30days', startDate, endDate, currency, propertyId }: AnalyticsQueryInput = {}): Promise<AnalyticsResponse<AnalyticsSummary>> => {
    throw new Error("public-skeleton: not implemented");
};

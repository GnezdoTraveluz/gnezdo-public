'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { apiServices } from '../services';
import type { AnalyticsQueryInput, AnalyticsResponse, TrendSeriesPoint } from './types';
export const fetchRevenueTrend = async ({ period = 'last30days', startDate, endDate, groupBy = 'day', currency, propertyId }: AnalyticsQueryInput = {}): Promise<AnalyticsResponse<TrendSeriesPoint[]>> => {
    throw new Error("public-skeleton: not implemented");
};

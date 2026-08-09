'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { apiServices } from '../services';
import type { AnalyticsQueryInput, AnalyticsResponse, NamedCountItem } from './types';
export const fetchRevenueByProperty = async ({ period = 'last30days', startDate, endDate, limit = 10, currency, propertyId }: AnalyticsQueryInput = {}): Promise<AnalyticsResponse<NamedCountItem[]>> => {
    throw new Error("public-skeleton: not implemented");
};

'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { apiServices } from '../services';
import type { AnalyticsQueryInput, AnalyticsResponse, SourceMixItem } from './types';
export const fetchSourceMix = async ({ period = 'last30days', startDate, endDate, currency, propertyId }: AnalyticsQueryInput = {}): Promise<AnalyticsResponse<SourceMixItem[]>> => {
    throw new Error("public-skeleton: not implemented");
};

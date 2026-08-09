'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { apiServices } from '../services';
import type { ActivityItem, AnalyticsResponse } from './types';
import type { CurrencyType } from '@/types';
export const fetchRecentActivity = async (limit = 10, currency?: CurrencyType, propertyId?: string, period?: string, startDate?: number, endDate?: number): Promise<AnalyticsResponse<ActivityItem[]>> => {
    throw new Error("public-skeleton: not implemented");
};

import { createFeathersServerClient } from '@/services/feathersServer';
import { apiServices } from '../services';
import type { AnalyticsResponse, TodayScheduleData } from './types';
import type { PeriodValue } from '@/components/custom/charts/PeriodSwitcher';
export type { AnalyticsResponse, TodayScheduleData } from './types';
export type FetchScheduleInput = {
    period?: PeriodValue;
    startDate?: number;
    endDate?: number;
    currency?: string;
    propertyId?: string;
};
export const fetchSchedule = async ({ period, startDate, endDate, currency, propertyId }: FetchScheduleInput = {}): Promise<AnalyticsResponse<TodayScheduleData>> => {
    throw new Error("public-skeleton: not implemented");
};

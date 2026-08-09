'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { apiServices } from '../services';
import type { PeriodValue } from './period';
import type { AnalyticsResponse, BookingListData } from './types';
export type FetchBookingsListInput = {
    period: PeriodValue;
    startDate?: number;
    endDate?: number;
    currency?: string;
    propertyId?: string;
    source?: string;
    limit?: number;
};
export const fetchBookingsList = async ({ period, startDate, endDate, currency, propertyId, source, limit }: FetchBookingsListInput): Promise<AnalyticsResponse<BookingListData>> => {
    throw new Error("public-skeleton: not implemented");
};

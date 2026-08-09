'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { apiServices } from '../services';
import type { AnalyticsQueryInput, AnalyticsResponse, GuestReport } from './types';
/**
 * Server-side fetcher for the analytics `guest-report` widget.
 *
 * Returns repeat-vs-new guest split, top countries by booking count, and
 * the average length-of-stay. Powers the Guests tab.
 */
export const fetchGuestReport = async ({ period = 'last30days', startDate, endDate, currency, propertyId }: AnalyticsQueryInput = {}): Promise<AnalyticsResponse<GuestReport>> => {
    throw new Error("public-skeleton: not implemented");
};

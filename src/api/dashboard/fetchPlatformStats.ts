'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { apiServices } from '../services';
import type { AnalyticsResponse, CurrencyInput, PlatformStats } from './types';
export const fetchPlatformStats = async ({ currency, propertyId }: CurrencyInput = {}): Promise<AnalyticsResponse<PlatformStats>> => {
    throw new Error("public-skeleton: not implemented");
};

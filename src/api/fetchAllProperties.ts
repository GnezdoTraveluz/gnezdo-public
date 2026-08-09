'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { type FeathersResponse } from '@/types';
import { type FetchPropertiesQuery, type Property } from './properties/types';
import { apiServices } from './services';
const MAX_PAGE_LIMIT = 50;
// Defensive cap: 50 pages × 50 = 2,500 records max. Prevents infinite loops
// if the backend ever returns bad pagination metadata. See fetchAllBookings
// for the full rationale.
const MAX_PAGES = 50;
/**
 * Fetches every property matching `query`, looping past the backend's
 * per-request pagination cap (50) until all pages are collected.
 * The bookings calendar needs the full property list, not a single page.
 */
export const fetchAllProperties = async ({ query = {} }: FetchPropertiesQuery = {}): Promise<{
    data: Property[];
    total: number;
}> => {
    throw new Error("public-skeleton: not implemented");
};

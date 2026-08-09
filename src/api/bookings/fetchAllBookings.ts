'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { type FeathersResponse } from '@/types';
import { apiServices } from '../services';
import { type Booking, type FetchBookingsQuery } from './types';
const MAX_PAGE_LIMIT = 50;
// Defensive cap: with MAX_PAGE_LIMIT=50 this yields 2,500 records max. If
// hit, the dataset is bigger than the UI can sensibly render in one shot
// — log a warning so the operator can investigate (likely needs windowing
// on the UI side, not a higher cap here). Prevents infinite loops if a
// backend bug ever returns `total: Infinity` or a stale `total: 0` after
// `data.length > 0`.
const MAX_PAGES = 50;
/**
 * Fetches every booking matching `query`, looping past the backend's
 * per-request pagination cap (50) until all pages are collected.
 * The calendar view needs the full dataset, not a single page.
 *
 * NOTE: a previous version wrapped this in `unstable_cache` for a 30s
 * TTL. That broke in production: `unstable_cache` forbids dynamic
 * sources like `cookies()`, and `createFeathersServerClient` reads the
 * JWT cookie internally. The wrapper was removed — initial SSR fetches
 * happen once per page render (per the project's data-flow conventions
 * in CLAUDE.md), so the cache only ever de-duped a single render.
 * Real-time updates after the initial paint flow through socket.io
 * listeners attached in BookingsUI.
 */
export const fetchAllBookings = async ({ query = {} }: FetchBookingsQuery = {}): Promise<{
    data: Booking[];
    total: number;
}> => {
    throw new Error("public-skeleton: not implemented");
};

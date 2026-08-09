'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { type FeathersResponse } from '@/types';
import { apiServices } from '../services';
import { type Facility, type FetchFacilitiesQuery } from './types';
export const fetchFacilities = async ({ query }: FetchFacilitiesQuery): Promise<FeathersResponse<Facility>> => {
    throw new Error("public-skeleton: not implemented");
};
/**
 * Fetches ALL facilities matching the given query in a single request.
 *
 * Uses FeathersJS's per-call pagination override (`?paginate=false`) so the
 * backend returns the raw array directly, bypassing `paginate.max`. For 301
 * facilities this replaces a previous `$limit: 50 / $skip` loop that issued
 * up to 7 sequential requests per form load.
 *
 * Returns `Facility[]` (not the `{data,total}` envelope). The `Array.isArray`
 * guard keeps the helper safe if a future backend change re-wraps the
 * response — falls back to unwrapping `res.data ?? []`.
 */
export const fetchAllFacilities = async ({ query = {} }: {
    query?: FetchFacilitiesQuery['query'];
} = {}): Promise<Facility[]> => {
    throw new Error("public-skeleton: not implemented");
};

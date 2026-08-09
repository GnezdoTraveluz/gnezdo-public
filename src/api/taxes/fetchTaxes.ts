'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { type FeathersResponse } from '@/types';
import { apiServices } from '../services';
import { type FetchTaxesQuery, type Tax } from './types';
export const fetchTaxes = async ({ query }: FetchTaxesQuery = {}): Promise<FeathersResponse<Tax>> => {
    throw new Error("public-skeleton: not implemented");
};
/**
 * Server-side iteration that fetches ALL taxes matching the given query.
 *
 * Pages through FeathersJS with `$skip` + `$limit` until `response.total` is
 * satisfied. Backend `config/default.json` pins `paginate.max = 50`, so
 * `$limit` is always clamped server-side. We step `skip` by the number of
 * items the server ACTUALLY returned (not by the requested `$limit`) so a
 * clamped page size never causes us to skip over rows.
 *
 * Mirrors `fetchAllFacilities` (src/api/facilities/fetchFacilities.ts) — kept
 * shape-identical so callers can swap facilities↔taxes without changing the
 * consumption pattern.
 *
 * Returns `Tax[]` (not the `{data,total}` envelope) since the channex sync
 * helpers consume the flat list to build an `_id` → `Tax` lookup map.
 */
export const fetchAllTaxes = async ({ query = {} }: {
    query?: FetchTaxesQuery['query'];
} = {}): Promise<Tax[]> => {
    throw new Error("public-skeleton: not implemented");
};

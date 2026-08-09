import { fetchAllTaxes } from '@/api/taxes/fetchTaxes';
/**
 * Resolve local Tax `_id` strings to the matching Channex UUIDs.
 *
 * Forward-looking: backend `syncTaxSetForProperty` currently resolves
 * local `_id`s itself. This helper is wired up but unused in the wire
 * payload — see `syncPropertyWithChannex.ts` for the call site.
 *
 * Taxes without a synced `channexId` are dropped with a warning so they
 * don't poison the payload — Channex would 422 the whole request otherwise.
 */
export async function mapLocalTaxesToChannexIds(localIds: string[]): Promise<string[]> {
    throw new Error("public-skeleton: not implemented");
}

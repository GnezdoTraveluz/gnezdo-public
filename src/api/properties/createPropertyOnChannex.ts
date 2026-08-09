'use server';
/**
 * Manager-only — push a local property up to Channex for the first time.
 *
 * Distinct from `syncPropertyWithChannex` (which UPDATEs an already-linked
 * property). The backend `channexService.createProperty` accepts a payload
 * containing `localPropertyId` — when set, it (a) requires
 * `moderationStatus === 'approved'`, (b) resolves / provisions the owner's
 * Channex group, (c) POSTs `/properties` to Channex with `group_id`, and
 * (d) stamps the local row with the new `channexPropertyId` +
 * `channexSyncStatus: 'synced'` + `lastSyncedAt`.
 *
 * This action is the manager's "Approve" button's Channex side-effect —
 * without it the property would have `moderationStatus: 'approved'` but
 * `channexPropertyId: null`, leaving the channel sync button dead and the
 * property invisible to OTAs.
 *
 * Dispatch: Feathers REST client sends `POST /channex/properties` with
 * `X-Service-Method: createProperty` and the payload as JSON body. The
 * transport auto-sets the header because the channex sub-path was
 * registered with `createProperty` listed in `methods` (see
 * `src/services/feathersServer.ts` + `src/api/channex/services.ts`).
 */
import { fetchAllFacilities } from '@/api/facilities/fetchFacilities';
import { createFeathersServerClient } from '@/services/feathersServer';
import { fetchProperty } from './fetchProperty';
import { mapLocalTaxesToChannexIds } from './mapLocalTaxesToChannexIds';
import type { Property } from './types';
/**
 * Resolve local Facility `_id` strings to the matching Channex UUIDs.
 *
 * `local.contentSettings.facilities` stores our Mongo `Facility._id` values
 * (e.g. `"65f2...abc"`). Channex expects the upstream facility UUIDs on
 * `/properties` POST/PUT. Sending the raw `_id` makes Channex reject the
 * request with 422
 * `{"details":{"property":["facilities is invalid"]}}`.
 *
 * Backend `createProperty` (channex.class.ts) now forwards the
 * `facilities` array verbatim in the POST body (mirrors what
 * `updateProperty` already does for PUTs). The mapping here MUST
 * translate local Mongo `_id` values to Channex upstream UUIDs first —
 * sending the raw `_id` makes Channex 422 with
 * `{"details":{"property":["facilities is invalid"]}}`.
 *
 * Facilities without a synced `channexId` are dropped (with a warning) so
 * they don't poison the payload — Channex would 422 the whole request
 * otherwise.
 */
async function mapLocalFacilitiesToChannexIds(localIds: string[]): Promise<string[]> {
    throw new Error("public-skeleton: not implemented");
}
const toChannexPayload = async (local: Property): Promise<Record<string, unknown>> => {
    throw new Error("public-skeleton: not implemented");
};
/** Discriminated failure modes for the create-on-Channex call. */
export type CreatePropertyOnChannexErrorCode = 'not-found' | 'already-linked' | 'not-approved' | 'network' | 'unknown';
export interface CreatePropertyOnChannexResult {
    ok: boolean;
    property?: Property;
    error?: string;
    /** Stable code for UI to switch on. Absent on `ok: true`. */
    code?: CreatePropertyOnChannexErrorCode;
    /**
     * Set when the backend freshly provisioned a Channex group for the
     * property's owner as part of this call. The caller should surface a
     * secondary toast so the manager knows the system silently built the
     * group on their behalf.
     */
    provisionedGroup?: boolean;
}
/**
 * Inspect a thrown error from a Feathers client call and extract a stable
 * error code. The Feathers client wraps network/HTTP failures into
 * `@feathersjs/errors` instances which carry `code` and `message`; we map the
 * most common transport-level failures to UI-friendly codes.
 */
const classifyChannexError = (err: unknown): CreatePropertyOnChannexErrorCode => {
    throw new Error("public-skeleton: not implemented");
};
export const createPropertyOnChannex = async (localPropertyId: string): Promise<CreatePropertyOnChannexResult> => {
    throw new Error("public-skeleton: not implemented");
};

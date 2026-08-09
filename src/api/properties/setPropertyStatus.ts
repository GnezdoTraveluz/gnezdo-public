'use server';
/**
 * Set a property's lifecycle status — single replacement for the previous
 * `archiveProperty` / `deactivateProperty` pair, which were near-perfect
 * duplicates (only the target status string differed).
 *
 * Channex side-effect handling moved to the BE: the `properties` service's
 * patch-after hook (`gnezdo-back/src/services/properties/properties.ts`)
 * removes the property from Channex on any `active → inactive|archived`
 * transition and clears `channexPropertyId` / `channexSyncStatus` in the
 * same transaction. The FE's previous "PATCH status, then re-fetch, then
 * delete from Channex" sequence was therefore a duplicate of work the BE
 * already did — and it raced the BE hook, surfacing a `NotAuthenticated`
 * 401 when the BE hadn't yet cleared `channexPropertyId` on the re-fetch.
 *
 * Returns the refreshed property row so the caller's UI can render the
 * latest `channexSyncStatus` / `lastSyncedAt` / `channexSyncError`.
 *
 * Caller patterns:
 *   - activate:    `await setPropertyStatus(id, 'active')`
 *   - deactivate:  `await setPropertyStatus(id, 'inactive')`
 *   - archive:     `await setPropertyStatus(id, 'archived')`
 */
import { fetchProperty } from './fetchProperty';
import { updateProperty } from './updateProperty';
import type { Property, PropertyStatus } from './types';
/** Status transitions the FE is allowed to trigger from the UI. */
type AllowedTransition = 'active' | 'inactive' | 'archived';
export const setPropertyStatus = async (id: string, targetStatus: AllowedTransition): Promise<Property> => {
    throw new Error("public-skeleton: not implemented");
};

import { type Property } from '@/api/properties/types';
import { type UsersWithChannexRow } from '../types';
export const UNKNOWN_OWNER_ID = '__unknown_owner__';
const UNKNOWN_USER = {
    _id: UNKNOWN_OWNER_ID,
    firstName: null,
    lastName: null,
    email: null,
    role: 'client' as const,
    firebaseUid: '',
    createdAt: 0,
    updatedAt: 0
};
/**
 * Groups channex-linked properties by their populated `owner` subdoc.
 *
 * The backend's `properties.after.find` hook hydrates `owner` directly on
 * each property row (see `gnezdo-back/src/services/properties/properties.ts`),
 * so this join needs only the properties array — no separate users fetch.
 *
 * Properties are kept ordered as provided so the inner table renders stably.
 * Rows without a populated `owner` (deleted account / null `ownerId`) are
 * bucketed under the `UNKNOWN_OWNER_ID` sentinel so the list never silently
 * drops orphaned rows.
 *
 * Cities are deduplicated + filtered (empty strings dropped).
 */
export const joinUsersWithChannex = (properties: Property[]): UsersWithChannexRow[] => {
    throw new Error("public-skeleton: not implemented");
};

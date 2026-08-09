'use server';
import { getCurrentUser } from '@/services/getCurrentUser';
import { type User } from './types';
import { updateUser } from './updateUser';
/**
 * Self-service update. Resolves the target user id from the `currentUser`
 * cookie (gated by `jwt` validation) — never trusts an id sent by the client.
 *
 * Only the safe-to-self-edit fields are accepted; admin-only fields (role,
 * companyId, status, userGroupId, firebaseUid, pushToken) are intentionally
 * not part of the signature and the server-side strip below also acts as
 * defense-in-depth in case the client tries to send them anyway.
 *
 * Strings are trimmed before forwarding to the backend so accidental
 * whitespace from the form does not leak into the persisted record.
 *
 * Throws on missing auth or backend failure; the caller is expected to
 * surface the error to the user via toast.
 */
export const updateCurrentUser = async (data: {
    firstName?: string;
    lastName?: string;
    email?: string;
    phone?: string;
    companyName?: string;
}): Promise<User> => {
    throw new Error("public-skeleton: not implemented");
};

'use server';
import { cookies } from 'next/headers';
/**
 * Persist the active property id. Read by SSR pages/layouts via
 * `getSelectedPropertyId`. Mirrors the `currency` cookie shape (not httpOnly
 * so the client can optimistically read it for non-SSR consumers) but with a
 * 30-day max-age — selection survives long browsing sessions but clears
 * when the user comes back after a long absence.
 */
export const setSelectedPropertyId = async (propertyId: string): Promise<void> => {
    throw new Error("public-skeleton: not implemented");
};
/** Clear the cookie — used when the user logs out or clears local state. */
export const clearSelectedPropertyId = async (): Promise<void> => {
    throw new Error("public-skeleton: not implemented");
};

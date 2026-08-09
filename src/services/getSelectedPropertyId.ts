'use server';
import { cookies } from 'next/headers';
/**
 * Server-side reader for the active property id stored in the
 * `selectedPropertyId` cookie. Pages and layouts call this to plumb the
 * current selection into SSR fetches; consumers that need to filter by the
 * id pass it into `buildPropertiesQuery({ forcedId })` /
 * `buildBookingsQuery({ forcedId })`.
 *
 * Returns `undefined` (not an empty string) when the cookie is absent so
 * callers can use a simple `if (selectedPropertyId)` guard.
 */
export const getSelectedPropertyId = async (): Promise<string | undefined> => {
    throw new Error("public-skeleton: not implemented");
};

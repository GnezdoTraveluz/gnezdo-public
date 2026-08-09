'use server';
/**
 * Cell-modal guard for the rates page. Calls the BE
 * `POST /channex/availability/check-block` endpoint to find any
 * non-cancelled booking that overlaps the target date for the given
 * property/room-type. Local-Mongo read on the BE — no Channex call,
 * no rate-limit impact.
 *
 * Returns: `{ blocked: boolean, bookings: Array<{ id, checkin, checkout, status }> }`
 *
 * Surface errors as-is. Callers (`RateCellModal`) translate them into
 * toasts; silently swallowing the error here would turn a backend
 * outage into a silent "always allow edit" footgun.
 */
import { createFeathersServerClient } from '@/services/feathersServer';
export interface CheckBlockResult {
    blocked: boolean;
    bookings: Array<{
        id: string;
        checkin: string;
        checkout: string;
        status: string;
    }>;
}
export const checkBlock = async ({ propertyId, roomTypeId, date }: {
    propertyId: string;
    roomTypeId: string;
    date: string;
}): Promise<CheckBlockResult> => {
    throw new Error("public-skeleton: not implemented");
};

'use server';
/**
 * Opens a one-time token + iframe URL for connecting OTA channels to a property.
 *
 * Routes through the Feathers REST client: `POST /channex/mapping-token`
 * with `X-Service-Method: createMappingToken` header. Body is a structured
 * `{ propertyId }` object — `propertyId` is the **Channex UUID** (the
 * `property.channexPropertyId` field), not the local Mongo `_id`. The
 * server-side method resolves RBAC via the JWT user (see `scopeUser(params)`)
 * and returns `{ iframeUrl, propertyId }`. Canonical signature at
 * gnezdo-back/_archive_api-server/routes/channex.ts:2446-2503.
 *
 * Called from the channex UI `MappingTab` (client component). Kept as a
 * server action so the JWT cookie doesn't need to be touched client-side.
 */
import { createFeathersServerClient } from '@/services/feathersServer';
export interface ChannexMappingToken {
    iframeUrl: string;
    /** Channex UUID — the `property.channexPropertyId` field, NOT the local Mongo `_id`. */
    propertyId: string;
}
export const createChannexMappingToken = async ({ propertyId }: {
    propertyId: string;
}): Promise<ChannexMappingToken> => {
    throw new Error("public-skeleton: not implemented");
};

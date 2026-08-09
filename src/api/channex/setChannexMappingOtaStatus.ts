'use server';
/**
 * Set the `otaAccountStatus` flag ('new' | 'existing' | 'unknown') on an
 * already-existing `channex_channel_mappings` row.
 *
 * Routes through the Feathers REST client: `POST /channex/channel-mappings`
 * with `X-Service-Method: setChannelOtaStatus` header. The mapping row
 * must already exist (Ticket B backfill: the persona was stashed in
 * localStorage on the first dialog open, then carried to the BE here on
 * the next reopen / detail-page load). Called from the channex UI; the
 * upstream method resolves RBAC via `scopeUser(params)`.
 */
import { type ChannexOtaAccountStatus } from '@/api/channex/types';
import { createFeathersServerClient } from '@/services/feathersServer';
export const setChannexMappingOtaStatus = async ({ channexMappingId, otaAccountStatus }: {
    channexMappingId: string;
    otaAccountStatus: ChannexOtaAccountStatus;
}): Promise<unknown> => {
    throw new Error("public-skeleton: not implemented");
};

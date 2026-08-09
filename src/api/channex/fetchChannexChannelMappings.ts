'use server';
/**
 * Fetch the list of `channex_channel_mappings` rows for a property.
 *
 * Routes through the Feathers REST client: `POST /channex/channel-mappings`
 * with `X-Service-Method: getChannelMappings` header. Body is a structured
 * `{ propertyId }` query object. Returns the `{ data, total }` envelope
 * the upstream method exposes, where each row is a mapping between a local
 * property and a Channex channel with the current `otaAccountStatus` /
 * `activationStatus` flags (see `ChannexChannelMapping` in `types.ts`).
 *
 * Called from the channex UI to backfill persona state during mapping
 * dialog open (Ticket B).
 */
import { createFeathersServerClient } from '@/services/feathersServer';
import { type FeathersResponse } from '@/types';
import { type ChannexChannelMapping } from './types';
export const fetchChannexChannelMappings = async ({ propertyId }: {
    propertyId: string;
}): Promise<FeathersResponse<ChannexChannelMapping>> => {
    throw new Error("public-skeleton: not implemented");
};

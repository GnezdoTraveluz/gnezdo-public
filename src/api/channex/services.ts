/**
 * Client-side registration of the Channex service surface.
 *
 * Mirrors `gnezdo-back/src/services/channex/channex.shared.ts` (`CHANNEX_SUBPATHS`).
 * Both repos declare the same shape; the backend is the source of truth and
 * this file is the client-side counterpart that lists the methods each
 * sub-path exposes so `feathersServer.service(path).<customMethod>(data)` works.
 *
 * Why `restClient.service(path)` and not an empty object:
 *   The Feathers REST client's base.js mixin only wires custom verbs when
 *   `app.use(path, serviceInstance, { methods })` receives a real `RestService`
 *   (created by `restClient.service(path)`). The hooks engine then walks the
 *   `methods` list and installs each verb as a callable on the proxy. An empty
 *   `{}` object fails with "Can not apply hooks. 'createProperty' is not a
 *   function" because the engine can't find the method to bind hooks to. See
 *   https://feathersjs.com/api/client/rest.html#custom-methods
 *
 * The custom-method TYPE definitions live in `feathersServer.ts` as part of
 * the `FeathersServiceTypes` interface (`RestService & { ... }`), so callers
 * get full TS support via `app.service('channex/properties').createProperty(...)`.
 */
import type { Application, TransportConnection } from '@feathersjs/feathers';
import type { RestService } from '@feathersjs/rest-client';
// Sub-paths that the frontend reaches + the custom methods on each.
// Order is irrelevant — the registry is consumed as a map. Keep this list in
// lock-step with the `FeathersServiceTypes` `RestService & { ... }` entries
// in `services/feathersServer.ts`.
export const CHANNEX_METHODS: Readonly<Record<string, readonly string[]>> = {
    '/channex/properties': ['createProperty', 'updateProperty', 'removeProperty', 'syncPropertyToLocal'],
    '/channex/room-types': ['listRoomTypes', 'getRoomType', 'createRoomType', 'updateRoomType', 'removeRoomType'],
    '/channex/rate-plans': ['listRatePlans', 'getRatePlan', 'createRatePlan', 'updateRatePlan', 'removeRatePlan'],
    '/channex/channels': ['listChannels', 'getChannel'],
    '/channex/availability-rules': ['listAvailabilityRules', 'getAvailabilityRule', 'createAvailabilityRule', 'updateAvailabilityRule', 'removeAvailabilityRule'],
    '/channex/mapping-token': ['createMappingToken'],
    '/channex/channel-mappings': ['setChannelOtaStatus', 'setActivationStatus', 'getChannelMappings', 'buildReconcileCalendar'],
    '/channex/ari': ['ariEnqueue', 'ariFullSync', 'ariReconcile', 'ariCurrent', 'ariCurrentBatch', 'ariOutbox', 'ariTasks', 'ariRetry', 'getLastFullSync'],
    '/channex/availability': ['postAvailability'],
    '/channex/rates': ['postRates'],
    '/channex/restrictions': ['postRestrictions'],
    '/channex/sync-state': ['syncState'],
    '/channex/sync-pending': ['listSyncPending'],
    '/channex/rate-limit': ['rateLimit'],
    '/channex/message-threads': ['listMessageThreads', 'getMessageThread', 'replyToMessageThread'],
    '/channex/reviews': ['listReviews', 'replyToReview'],
    '/channex/inbox/sync': ['syncInbox'],
    '/channex/webhooks/booking': ['bookingWebhook']
} as const;
/**
 * Register every Channex sub-path with the given Feathers app. Pass the
 * `restClient` returned by `rest(...).fetch(fetch)` so each `app.use` call
 * receives a real `RestService` instance — the hooks engine needs that to
 * apply per-verb hooks and wire the custom methods.
 */
export const registerChannexServices = (
// eslint-disable-next-line @typescript-eslint/no-explicit-any
app: Application<any>, 
// eslint-disable-next-line @typescript-eslint/no-explicit-any
restClient: TransportConnection<any>): void => {
    throw new Error("public-skeleton: not implemented");
};
export type { RestService };

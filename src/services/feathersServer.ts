'use server';
import authentication from '@feathersjs/authentication-client';
import { feathers } from '@feathersjs/feathers';
import rest, { type RestService } from '@feathersjs/rest-client';
import { cookies } from 'next/headers';
import { env } from 'next-runtime-env';
import { registerChannexServices } from '@/api/channex/services';
import { getServerEnv } from '@/config/serverEnv';
import { TG_JWT_COOKIE } from '@/containers/telegram/services/tgCookieNames';
import { clearAuthAndRedirect } from '@/services/getCurrentUser';
import type { ChannexChannelActivationStatus, ChannexChannelMapping, ChannexOtaAccountStatus, ChannexReconcileCalendar } from '@/api/channex/types';
let _cachedApp: Awaited<ReturnType<typeof createFeathersServerClient>> | undefined;
export const feathersServer = async () => {
    throw new Error("public-skeleton: not implemented");
};
interface FeathersServiceTypes {
    users: RestService & {
        unlinkTelegram(id: string, params?: Record<string, unknown>): Promise<unknown>;
        getTelegramLinkProof(params?: Record<string, unknown>): Promise<{
            proofs: unknown[];
        }>;
        linkTelegram(data: {
            telegramId: number;
            callerId?: string;
        }, params?: Record<string, unknown>): Promise<unknown>;
        setTelegramNotifyEnabled(data: {
            enabled: boolean;
            callerId?: string;
        }, params?: Record<string, unknown>): Promise<unknown>;
    };
    properties: RestService;
    media: RestService;
    uploads: RestService;
    facilities: RestService;
    policies: RestService;
    taxes: RestService;
    invitations: RestService;
    'user-groups': RestService;
    bookings: RestService;
    analytics: RestService;
    'channex/properties': RestService & {
        createProperty(data: Record<string, unknown>, params?: Record<string, unknown>): Promise<unknown>;
        updateProperty(data: Record<string, unknown> & {
            id: string;
        }, params?: Record<string, unknown>): Promise<unknown>;
        removeProperty(id: string, params?: Record<string, unknown>): Promise<unknown>;
        syncPropertyToLocal(id: string, params?: Record<string, unknown>): Promise<unknown>;
    };
    'channex/room-types': RestService & {
        listRoomTypes(query: Record<string, unknown>, params?: Record<string, unknown>): Promise<unknown>;
        getRoomType(id: string, params?: Record<string, unknown>): Promise<unknown>;
        createRoomType(data: Record<string, unknown>, params?: Record<string, unknown>): Promise<unknown>;
        updateRoomType(data: Record<string, unknown> & {
            id: string;
        }, params?: Record<string, unknown>): Promise<unknown>;
        removeRoomType(id: string, params?: Record<string, unknown>): Promise<unknown>;
    };
    'channex/rate-plans': RestService & {
        listRatePlans(query: Record<string, unknown>, params?: Record<string, unknown>): Promise<unknown>;
        getRatePlan(id: string, params?: Record<string, unknown>): Promise<unknown>;
        createRatePlan(data: Record<string, unknown>, params?: Record<string, unknown>): Promise<unknown>;
        updateRatePlan(data: Record<string, unknown> & {
            id: string;
        }, params?: Record<string, unknown>): Promise<unknown>;
        removeRatePlan(id: string, params?: Record<string, unknown>): Promise<unknown>;
    };
    'channex/channels': RestService & {
        listChannels(query: Record<string, unknown>, params?: Record<string, unknown>): Promise<unknown>;
        getChannel(id: string, params?: Record<string, unknown>): Promise<unknown>;
    };
    'channex/availability-rules': RestService & {
        listAvailabilityRules(query: Record<string, unknown>, params?: Record<string, unknown>): Promise<unknown>;
        getAvailabilityRule(id: string, params?: Record<string, unknown>): Promise<unknown>;
        createAvailabilityRule(data: Record<string, unknown>, params?: Record<string, unknown>): Promise<unknown>;
        updateAvailabilityRule(data: Record<string, unknown> & {
            id: string;
        }, params?: Record<string, unknown>): Promise<unknown>;
        removeAvailabilityRule(id: string, params?: Record<string, unknown>): Promise<unknown>;
    };
    'channex/availability': RestService & {
        // Legacy one-shot (returns `MethodNotAllowed` since the ARI outbox
        // is the only allowed push path). Kept for typing only.
        postAvailability(data: Record<string, unknown>, params?: Record<string, unknown>): Promise<unknown>;
        // Local-Mongo read used by the rates-page cell-modal guard. Returns
        // { blocked: boolean, bookings: Array<{ id, checkin, checkout, status }> }.
        // See `channex.class.ts:checkBlock` on BE.
        checkBlock(data: {
            propertyId: string;
            roomTypeId?: string;
            date: string;
        }, params?: Record<string, unknown>): Promise<{
            blocked: boolean;
            bookings: Array<{
                id: string;
                checkin: string;
                checkout: string;
                status: string;
            }>;
        }>;
    };
    'channex/rates': RestService & {
        postRates(data: Record<string, unknown>, params?: Record<string, unknown>): Promise<unknown>;
    };
    'channex/restrictions': RestService & {
        postRestrictions(data: Record<string, unknown>, params?: Record<string, unknown>): Promise<unknown>;
    };
    'channex/ari': RestService & {
        ariEnqueue(data: Record<string, unknown>, params?: Record<string, unknown>): Promise<unknown>;
        ariFullSync(data: {
            channexPropertyId: string;
        }, params?: Record<string, unknown>): Promise<unknown>;
        ariReconcile(data: {
            channexPropertyId: string;
        }, params?: Record<string, unknown>): Promise<unknown>;
        ariCurrent(query: Record<string, unknown>, params?: Record<string, unknown>): Promise<unknown>;
        ariCurrentBatch(data: Record<string, unknown>, params?: Record<string, unknown>): Promise<unknown>;
        ariOutbox(query: Record<string, unknown>, params?: Record<string, unknown>): Promise<unknown>;
        ariTasks(query: Record<string, unknown>, params?: Record<string, unknown>): Promise<unknown>;
        ariRetry(id: string, params?: Record<string, unknown>): Promise<unknown>;
        getLastFullSync(data: {
            channexPropertyId: string;
        }, params?: Record<string, unknown>): Promise<unknown>;
    };
    'channex/webhooks/booking': RestService & {
        bookingWebhook(data: Record<string, unknown>, params?: Record<string, unknown>): Promise<unknown>;
    };
    'channex/sync-state': RestService & {
        syncState(params?: Record<string, unknown>): Promise<unknown>;
    };
    'channex/rate-limit': RestService & {
        rateLimit(params?: Record<string, unknown>): Promise<unknown>;
    };
    'channex/sync-pending': RestService & {
        listSyncPending(query: Record<string, unknown>, params?: Record<string, unknown>): Promise<unknown>;
    };
    'channex/mapping-token': RestService & {
        createMappingToken(data: {
            propertyId: string;
        }, params?: Record<string, unknown>): Promise<unknown>;
    };
    'channex/channel-mappings': RestService & {
        setChannelOtaStatus(data: {
            channexMappingId: string;
            otaAccountStatus: ChannexOtaAccountStatus;
        }, params?: Record<string, unknown>): Promise<unknown>;
        setActivationStatus(data: {
            channexMappingId: string;
            activationStatus: ChannexChannelActivationStatus;
        }, params?: Record<string, unknown>): Promise<unknown>;
        getChannelMappings(query: {
            propertyId?: string;
            isActive?: boolean;
        }, params?: Record<string, unknown>): Promise<{
            data: ChannexChannelMapping[];
            total: number;
        }>;
        buildReconcileCalendar(query: {
            propertyId?: string;
            days?: number;
        }, params?: Record<string, unknown>): Promise<ChannexReconcileCalendar>;
    };
    'channex/inbox/sync': RestService & {
        syncInbox(params?: Record<string, unknown>): Promise<unknown>;
    };
    'channex-org/invites': RestService;
    'channex/message-threads': RestService & {
        listMessageThreads(query: Record<string, unknown>, params?: Record<string, unknown>): Promise<unknown>;
        getMessageThread(id: string, params?: Record<string, unknown>): Promise<unknown>;
        replyToMessageThread(data: Record<string, unknown> & {
            id: string;
        }, params?: Record<string, unknown>): Promise<unknown>;
    };
    'channex/reviews': RestService & {
        listReviews(query: Record<string, unknown>, params?: Record<string, unknown>): Promise<unknown>;
        replyToReview(data: Record<string, unknown> & {
            id: string;
        }, params?: Record<string, unknown>): Promise<unknown>;
    };
    [key: string]: RestService;
}
export const createFeathersServerClient = async () => {
    throw new Error("public-skeleton: not implemented");
};

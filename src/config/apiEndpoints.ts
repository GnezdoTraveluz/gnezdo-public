// API endpoint paths, relative to the OpenAPI server base `/api`.
// The `/api` prefix is supplied by NEXT_PUBLIC_REST_URL, so
// paths here MUST NOT include it. Query params (e.g. ?propertyId=) are assembled
// by callers via URLSearchParams and are intentionally kept out of this map.
export const apiEndpoints = {
    auth: {
        login: '/auth/login',
        logout: '/auth/logout',
        refresh: '/auth/refresh'
    },
    health: {
        check: '/healthz'
    },
    dashboard: {
        summary: '/dashboard/summary',
        todaySchedule: '/dashboard/today-schedule',
        revenueChart: '/dashboard/revenue-chart',
        channelPerformance: '/dashboard/channel-performance',
        platformStats: '/dashboard/platform-stats'
    },
    properties: {
        list: '/properties',
        create: '/properties',
        byId: (id: string) => `/properties/${id}`,
        approve: (id: string) => `/properties/${id}/approve`,
        reject: (id: string) => `/properties/${id}/reject`,
        photos: (id: string) => `/properties/${id}/photos`,
        photosOrder: (id: string) => `/properties/${id}/photos/order`,
        photoById: (id: string, photoId: string) => `/properties/${id}/photos/${photoId}`
    },
    bookings: {
        list: '/bookings',
        byId: (id: string) => `/bookings/${id}`,
        cancel: (id: string) => `/bookings/${id}/cancel`,
        revisions: (id: string) => `/bookings/${id}/revisions`,
        noShow: (id: string) => `/bookings/${id}/no-show`,
        invalidCard: (id: string) => `/bookings/${id}/invalid-card`,
        cancelInvalidCard: (id: string) => `/bookings/${id}/cancel-invalid-card`,
        deposits: (id: string) => `/bookings/${id}/deposits`,
        depositById: (id: string, depositId: string) => `/bookings/${id}/deposits/${depositId}`,
        channexCreate: '/bookings/channex',
        channexById: (id: string) => `/bookings/${id}/channex`,
        channexCancel: (id: string) => `/bookings/${id}/channex/cancel`
    },
    roomTypes: {
        list: '/room-types'
    },
    ratePlans: {
        list: '/rate-plans'
    },
    channels: {
        list: '/channels',
        connect: (id: string) => `/channels/${id}/connect`
    },
    messages: {
        list: '/messages'
    },
    reports: {
        revenue: '/reports/revenue',
        byChannel: '/reports/by-channel',
        byProperty: '/reports/by-property',
        guests: '/reports/guests'
    },
    userGroups: {
        list: '/user-groups',
        create: '/user-groups',
        byId: (id: string) => `/user-groups/${id}`,
        update: (id: string) => `/user-groups/${id}`,
        delete: (id: string) => `/user-groups/${id}`
    },
    users: {
        me: '/users/me',
        profile: '/users/me/profile',
        list: '/users',
        byId: (id: string) => `/users/${id}`
    },
    invitations: {
        list: '/invitations',
        create: '/invitations',
        byId: (id: string) => `/invitations/${id}`,
        delete: (id: string) => `/invitations/${id}`,
        resend: (id: string) => `/invitations/${id}/resend`,
        consume: '/invitations/consume'
    },
    admin: {
        resetData: '/admin/reset-data'
    },
    channex: {
        properties: {
            list: '/channex/properties',
            byId: (id: string) => `/channex/properties/${id}`,
            syncToLocal: (id: string) => `/channex/properties/${id}/sync-to-local`,
            mappingToken: (id: string) => `/channex/properties/${id}/mapping-token`
        },
        roomTypes: {
            list: '/channex/room-types',
            byId: (id: string) => `/channex/room-types/${id}`
        },
        ratePlans: {
            list: '/channex/rate-plans',
            byId: (id: string) => `/channex/rate-plans/${id}`
        },
        channels: {
            list: '/channex/channels'
        },
        availabilityRules: {
            list: '/channex/availability-rules',
            byId: (id: string) => `/channex/availability-rules/${id}`
        },
        availability: '/channex/availability',
        rates: '/channex/rates',
        syncState: '/channex/sync-state',
        rateLimit: '/channex/rate-limit',
        ari: {
            rateLimitStatus: '/channex/ari/rate-limit-status',
            current: '/channex/ari/current',
            enqueue: '/channex/ari/enqueue',
            outbox: '/channex/ari/outbox',
            tasks: '/channex/ari/tasks',
            fullSync: '/channex/ari/full-sync',
            retry: (id: string) => `/channex/ari/retry/${id}`
        },
        hotelPolicies: {
            list: '/channex/hotel-policies',
            byId: (id: string) => `/channex/hotel-policies/${id}`
        },
        facilities: {
            options: '/channex/facilities/options'
        },
        propertyFacilities: '/channex/property-facilities',
        taxes: {
            list: '/channex/taxes',
            byId: (id: string) => `/channex/taxes/${id}`
        },
        taxSets: {
            list: '/channex/tax-sets',
            byId: (id: string) => `/channex/tax-sets/${id}`
        },
        photos: {
            list: '/channex/photos',
            replace: '/channex/photos/replace',
            byId: (id: string) => `/channex/photos/${id}`
        },
        messageThreads: {
            list: '/channex/message-threads',
            messages: (id: string) => `/channex/message-threads/${id}/messages`,
            reply: (id: string) => `/channex/message-threads/${id}/reply`
        },
        reviews: {
            list: '/channex/reviews',
            reply: (id: string) => `/channex/reviews/${id}/reply`
        },
        inbox: {
            sync: '/channex/inbox/sync'
        }
    }
} as const;

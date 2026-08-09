/**
 * Channex entity types — mirrors the shapes returned by the live
 * `gnezdo-back` Feathers channex service (see `gnezdo-back/src/services/channex/channex.class.ts`).
 *
 * Backend normalises Channex API objects into these shapes before returning
 * them to REST callers. The local `_id` of room types / rate plans is the
 * Channex UUID — we keep both sides of the dual-key (`propertyId` for the
 * local property row, `channexPropertyId` for the upstream Channex row).
 */

// ── Property ────────────────────────────────────────────────────────────────

export interface ChannexProperty {
    id: string;
    title: string;
    currency: string;
    propertyType: 'hotel' | 'vacation_rental' | string;
    timezone: string;
    address?: string;
    city?: string;
    country?: string;
    latitude?: number;
    longitude?: number;
    postalCode?: string;
    stateRegion?: string;
    email?: string;
    phone?: string;
    website?: string;
    logoUrl?: string;
    description?: string;
    importantInfo?: string;
    minPrice?: number;
    maxPrice?: number;
    minStay?: number;
    maxStay?: number;
    autoAvailability?: boolean;
    channexPropertyId?: string;
}

// ── Room types ──────────────────────────────────────────────────────────────

export type ChannexRoomTypeKind = 'room' | 'dorm' | 'hostel' | string;

export interface ChannexRoomType {
    id: string;
    propertyId: string;
    channexPropertyId?: string;
    title: string;
    kind: ChannexRoomTypeKind;
    countOfRooms: number;
    capacity: number;
    defaultOccupancy: number;
    createdAt?: number;
}

// ── Rate plans ──────────────────────────────────────────────────────────────

export type ChannexSellMode = 'per_room' | 'per_person' | string;
export type ChannexRateMode = 'manual' | 'derived' | string;

export interface ChannexRatePlan {
    id: string;
    propertyId: string;
    roomTypeId: string;
    channexPropertyId?: string;
    channexRoomTypeId?: string;
    channexTaxSetId?: string;
    title: string;
    currency: string;
    sellMode: ChannexSellMode;
    rateMode: ChannexRateMode;
    primaryOccupancy?: number;
    createdAt?: number;
}

// ── Availability rules ──────────────────────────────────────────────────────

export type ChannexAvailabilityRuleType = 'close_out' | 'availability_offset' | 'max_availability' | string;

export interface ChannexAvailabilityRule {
    id: string;
    propertyId?: string;
    channexPropertyId?: string;
    title: string;
    ruleType: ChannexAvailabilityRuleType;
    value?: number;
    startDate?: string;
    endDate?: string;
    days?: string[]; // weekday codes: mo, tu, we, th, fr, sa, su
}

// ── Channels (Channex-side, not local `channels` collection) ────────────────

export type ChannexChannelHealth = 'active' | 'inactive' | 'needs_attention' | string;

export interface ChannexChannel {
    id: string;
    title: string;
    name?: string;
    code?: string;
    /** Actual channel identifier returned by the BE (e.g. "BookingCom",
     *  "AirBNB"). Different from `title` which the BE builds as
     *  "ChannelName - PropertyName" and is NOT safe to display. */
    channel?: string;
    category?: string;
    status?: string;
    propertyId?: string;
    propertyIds: string[];
    isActive?: boolean;
    state?: string | null;
    insertedAt?: string;
    logoColor?: string;
    updatedAt?: number;
    health?: ChannexChannelHealth;
}

// ── Mapping token ───────────────────────────────────────────────────────────

export interface ChannexMappingToken {
    iframeUrl: string;
    propertyId: string;
}

// ── ARI (Availability/Rates/Restrictions) ───────────────────────────────────

export interface ChannexAriOutboxEntry {
    id: string;
    channexPropertyId: string;
    channexRoomTypeId?: string;
    channexRatePlanId?: string;
    dateFrom: string;
    dateTo: string;
    fields?: Record<string, unknown>;
    status: 'pending' | 'in_flight' | 'sent' | 'parked' | 'failed' | string;
    attempts: number;
    lastError?: string;
    channexTaskId?: string;
    nextAttemptAt?: number;
    enqueuedAt?: number;
    sentAt?: number;
}

export interface ChannexAriTask {
    id: string;
    channexPropertyId: string;
    kind: 'availability' | 'rate' | 'restriction' | string;
    rowsCount: number;
    sentAt?: number;
}

export interface ChannexAriCurrent {
    channexPropertyId: string;
    rows: Array<{
        channexRoomTypeId?: string;
        channexRatePlanId?: string;
        date: string;
        availability?: number;
        rate?: number;
        minStayArrival?: number;
        minStayThrough?: number;
        maxStay?: number;
        closedArrival?: boolean;
        closedDeparture?: boolean;
        stopSell?: boolean;
    }>;
}

export interface ChannexRateLimit {
    primary: { remaining: number; limit: number; resetAt: number };
    ari: { remaining: number; limit: number; resetAt: number };
}

// ── Sync state / pending ────────────────────────────────────────────────────

export interface ChannexSyncState {
    lastRevisionId?: string;
    /** Epoch **milliseconds** of the most recent webhook receipt. `null` when none. */
    lastWebhookAt?: number | null;
    /** Epoch **milliseconds** of the most recent poll tick. `null` when none. */
    lastPollAt?: number | null;
    /** Epoch **milliseconds** of the most recent sync error (staff-only on BE). */
    lastErrorAt?: number | null;
    /** Truncated error message from the most recent sync error (staff-only on BE). */
    lastError?: string | null;
    /** Count of webhook auth failures since the last successful receipt. */
    webhookAuthFailCount?: number;
    /** Epoch **milliseconds** of the most recent webhook auth failure. `null` when none. */
    webhookAuthFailedAt?: number | null;
    /** Epoch **milliseconds** of the last row write to `channex_sync_state`. `null` when never written. */
    updatedAt?: number | null;
    /** PR-12 — epoch **milliseconds** of the oldest still-pending sync row, or null. */
    oldestPendingSyncAt?: number | null;
    /** PR-12 — alert threshold in ms (default 3_600_000 = 60min). */
    backlogAgeAlertMs?: number;
    /** PR-11 — booking-revision ack failure count (audit §8 Path 12). */
    ackFailCount?: number;
    /** PR-11 — epoch **milliseconds** of the most recent ack failure. */
    ackFailedAt?: number | null;
    /** PR-11 — truncated error message from the most recent ack failure (staff-only on BE). */
    lastAckError?: string | null;
    /** Gap 5-B — count of channel mappings for this property whose
     *  `liveness` is not `'live'`. Surfaces "a channel went
     *  inactive on the Channex side" without grepping webhook
     *  logs. `0` when every mapping is live. */
    nonLiveMappingsCount?: number;
    /** Ticket C — 24h counter for `sync_error` webhook events. */
    recentSyncErrorCount?: number;
    /** Ticket C — 24h counter for `sync_warning` webhook events. */
    recentSyncWarningCount?: number;
}

export interface ChannexPendingSync {
    id: string;
    propertyId: string;
    channexPropertyId?: string;
    attempts: number;
    nextRetryAt?: number;
    lastError?: string;
    createdAt: number;
}

// ── Inbox ───────────────────────────────────────────────────────────────────

export interface ChannexMessageThread {
    id: string;
    channexThreadId: string;
    channexBookingId?: string;
    channexPropertyId: string;
    channexChannelId?: string;
    localBookingId?: string;
    title?: string;
    provider?: string;
    isClosed?: boolean;
    messageCount?: number;
    lastMessageAt?: number;
    lastMessageText?: string;
    lastMessageSender?: string;
    hasUnread?: boolean;
}

export interface ChannexReview {
    id: string;
    channexPropertyId: string;
    channexChannelId?: string;
    channexBookingId?: string;
    localBookingId?: string;
    guestName?: string;
    content?: string;
    ota?: string;
    otaReservationId?: string;
    overallScore?: number;
    isHidden?: boolean;
    isReplied?: boolean;
    reply?: string;
    scores?: Record<string, number>;
    receivedAt?: number;
}

// ── Channel mapping ─────────────────────────────────────────────────────────

export type ChannexOtaAccountStatus = 'new' | 'existing' | 'unknown';
export type ChannexChannelActivationStatus = 'pending_review' | 'ready' | 'live' | 'deactivated';

export interface ChannexChannelMapping {
    // BE `getChannelMappings` returns rows as Feathers-style envelopes with `id`,
    // not `_id`. Align the field name with the wire format — `_id` was previously
    // referenced in `ChannexMappingDialog` and `ReconcileContainer` but those
    // reads were always undefined (see those call sites for context).
    id: string;
    propertyId: string;
    channexPropertyId: string;
    channelId: string;
    channelTitle?: string;
    otaName?: string | null;
    otaAccountStatus: ChannexOtaAccountStatus;
    activationStatus: ChannexChannelActivationStatus;
    availabilityConfigured: boolean;
    /** Epoch **milliseconds** of the first time this mapping went
     *  `activationStatus: 'live'`. `null` until then. Mirrors the
     *  BE `NormalizedChannelMapping` contract and the
     *  `channex-mapping.schema.ts:Type.Number()` shape. */
    channelActivatedAt?: number | null;
    /** Epoch **milliseconds** the row was inserted. */
    createdAt: number;
    /** Epoch **milliseconds** of the last patch on this row. */
    updatedAt: number;
}

export interface ChannexReconcileCalendarEntry {
    date: string; // YYYY-MM-DD
    available: boolean;
}

export interface ChannexReconcileCalendar {
    windowFrom: string;
    windowTo: string;
    days: number;
    entries: ChannexReconcileCalendarEntry[];
    total: number;
}

// ── Query types ─────────────────────────────────────────────────────────────

export interface ChannexListQuery {
    propertyId?: string;
    $limit?: number;
    $skip?: number;
    $sort?: Record<string, number>;
    [key: string]: unknown;
}

export interface ChannexAriListQuery extends ChannexListQuery {
    channexPropertyId?: string;
    status?: string;
}

export interface ChannexReviewListQuery extends ChannexListQuery {
    channexPropertyId?: string;
}

export interface ChannexThreadListQuery extends ChannexListQuery {
    channexPropertyId?: string;
}

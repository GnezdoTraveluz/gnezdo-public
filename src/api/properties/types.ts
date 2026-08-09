export type PropertyStatus = 'active' | 'inactive' | 'archived';

/** Manager-moderation state — new properties start at 'pending'. */
export type PropertyModerationStatus = 'pending' | 'approved' | 'rejected';

/** Health of the local ↔ Channex sync for a single property. */
export type ChannexSyncStatus = 'synced' | 'out_of_sync' | 'failed' | 'never';

export interface Property {
    _id: string;
    title: string;
    defaultCurrency: string;
    type: string;
    email: string;
    phone: string;
    website: string;
    country: string;
    timezone: string;
    postalCode: string;
    region: string;
    city: string;
    address: string;
    latitude: number;
    longitude: number;
    ownerId: string;
    createdBy: string;
    createdAt: number;
    updatedAt: number;
    status: PropertyStatus;
    /** Manager moderation state — set by `properties.data` resolver to 'pending' on create. */
    moderationStatus: PropertyModerationStatus;
    coverPhoto?: string;
    contentSettings: ContentSettings;
    settings: Settings;
    policyId?: string;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    policy?: any; // This will be populated with the policy object when fetching a property
    taxIds?: string[];
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    taxes?: any[]; // This will be populated with the tax objects when fetching a property
    /** Virtual field populated by the backend with presigned URLs for display — not persisted on write. */
    images?: PropertyImage[];
    /**
     * Virtual field populated by the backend's `properties.after.find`
     * hook from the row's `ownerId` — never persisted. Currently used by
     * the /channex list page to group properties by user without a second
     * FE fetch.
     */
    owner?: PropertyOwner;
    /** Channex property UUID — present when this property has been linked to the Channel Manager. */
    channexPropertyId?: string;
    /** Channex room-type UUID — stamped by the backend after a successful sync when `roomConfig` is set. */
    channexRoomTypeId?: string;
    /** Channex rate-plan UUID — stamped by the backend after a successful sync when `defaultPrice` is set. */
    channexRatePlanId?: string;
    /** Channex tax-set UUID — stamped by the backend after a successful `syncTaxSetForProperty`. Optional; only present when the property has taxIds set. */
    channexTaxSetId?: string;
    /**
     * Channex `hotel_policies` id for the cancellation-policy record —
     * separate from the regular hotel-policy id so a re-sync doesn't
     * clobber the property's real hotel-policy link with the
     * cancellation boilerplate row. Tracked locally for sync idempotency.
     */
    channexCancellationPolicyId?: string;
    /**
     * Mongo `media._id` values that have been successfully POSTed to
     * Channex via `/photos`. Drives the idempotency check in
     * `syncPhotosForProperty`. Replaces the legacy `channexPhotoIds`
     * field (which stored Channex UUIDs and was checked against Mongo
     * imageIds — never matched, so every sync re-POSTed every photo).
     */
    syncedImageIds?: string[];
    /**
     * Mongo imageId → Channex photo UUID map. Read on the orphan DELETE
     * pass to look up which Channex ids to DELETE when an image is
     * removed from `contentSettings.imageIds`.
     */
    channexPhotoMap?: Record<string, string>;
    /**
     * How in-sync this property is with its Channex counterpart. Stamped by
     * the channex service after every sync attempt in either direction.
     * `never` means the property has never been pushed to Channex yet.
     */
    channexSyncStatus?: ChannexSyncStatus;
    /** Unix-ms timestamp of the last successful sync (channex → local or local → channex). */
    lastSyncedAt?: number;
    /** Truncated error message from the last failed sync attempt. */
    channexSyncError?: string;
}

export interface PropertyImage {
    _id: string;
    url: string;
    fileType?: string;
}

export interface PropertyOwner {
    _id: string;
    firstName?: string;
    lastName?: string;
    email?: string;
    role?: 'client' | 'manager' | 'super-admin';
}

export interface ContentSettings {
    description: string;
    facilities: string[];
    importantInfo: string;
    imageIds: string[];
}

export interface Settings {
    priceSettings: PriceSettings;
    /**
     * Optional room configuration. When present, the manager's approval/sync
     * path creates a `Standard Room` on Channex using these values. Visible
     * in the form to every role — only managers actually trigger the sync.
     */
    roomConfig?: {
        rooms: number;
        adultOccupancy: number;
        childOccupancy: number;
    };
}

export interface PriceSettings {
    // Optional on create — FE hides min/max in create mode and the BE
    // schema (`properties.schema.ts`) marks them optional. Old data may
    // lack these fields too.
    minPrice?: number;
    maxPrice?: number;
    /** Applied to the base rate plan created on Channex during the manager's approval/sync. */
    defaultPrice: number;
}

type regexOption = { $regex: string; $options: string };

/**
 * Aggregate counts returned by the backend `properties-stats` after.find hook.
 * Used to render badges on the Properties filter tabs.
 *
 * Keys in each group are stable enum strings; values are non-negative ints.
 * Missing keys default to 0 in the UI.
 */
export interface PropertyStats {
    total: number;
    byStatus: Partial<Record<'active' | 'inactive' | 'archived', number>>;
    byModeration: Partial<Record<'pending' | 'approved' | 'rejected', number>>;
    byType: Partial<Record<'apartment' | 'hotel' | 'hostel' | 'camping', number>>;
    /** Includes `never` for unlinked properties; unlinked rows are reported under `never`. */
    byChannexSync: Partial<Record<'synced' | 'out_of_sync' | 'failed' | 'never', number>>;
}

/** Feathers paginated find response — `stats` is attached by the backend hook when present. */
export interface FeathersPropertiesResponse {
    data: Property[];
    total: number;
    limit: number;
    skip: number;
    stats?: PropertyStats;
}

export interface FetchPropertiesQuery {
    query?: {
        _id?: string;
        $limit?: number;
        $skip?: number;
        $sort?: {
            createdAt?: number;
            updatedAt?: number;
            status?: number;
        };
        $or?: {
            title?: { $regex: string; $options: string };
            defaultCurrency?: { $regex: string; $options: string };
            type?: { $regex: string; $options: string };
            email?: { $regex: string; $options: string };
            phone?: { $regex: string; $options: string };
            website?: { $regex: string; $options: string };
            country?: { $regex: string; $options: string };
            timezone?: { $regex: string; $options: string };
            postalCode?: { $regex: string; $options: string };
            region?: { $regex: string; $options: string };
            city?: { $regex: string; $options: string };
            address?: { $regex: string; $options: string };
        }[];
        $in?: {
            status?: PropertyStatus[];
        };
        status?: PropertyStatus | { $in: PropertyStatus[] };
        moderationStatus?: PropertyModerationStatus | { $in: PropertyModerationStatus[] };
        channexSyncStatus?: ChannexSyncStatus | { $in: ChannexSyncStatus[] };
        channexPropertyId?: string | null | { $ne: null };
        title?: string | regexOption;
        defaultCurrency?: string | regexOption;
        type?: string | regexOption;
        email?: string | regexOption;
        phone?: string | regexOption;
        website?: string | regexOption;
        country?: string | regexOption;
        timezone?: string | regexOption;
        postalCode?: string | regexOption;
        region?: string | regexOption;
        city?: string | regexOption;
        address?: string | regexOption;
        latitude?: number;
        longitude?: number;
        ownerId?: string;
        createdBy?: string;
        createdAt?: number;
        updatedAt?: number;
    };
}

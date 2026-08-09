import type { PolicyCreateData } from '@/api/policies/types';
import type { Property, PropertyStats } from '@/api/properties/types';
import type { TaxCreateData, TaxDateRange } from '@/api/taxes/types';
export type FilterKey = 'all' | 'active' | 'inactive' | 'archived' | 'pending' | 'synced' | 'unsynced' | 'failed';
export const FILTER_KEYS: readonly FilterKey[] = ['all', 'active', 'inactive', 'pending', 'synced', 'unsynced', 'failed', 'archived'] as const;
/** Tab → server-side stats bucket key. */
export const FILTER_STATS_KEY: Record<FilterKey, keyof PropertyStats | null> = {
    all: 'total',
    active: 'byStatus',
    inactive: 'byStatus',
    archived: 'byStatus',
    pending: 'byModeration',
    synced: 'byChannexSync',
    unsynced: 'byChannexSync',
    failed: 'byChannexSync'
} as const;
/** Resolves the count for a filter tab from the backend `stats` payload. */
export function countForFilter(stats: PropertyStats | undefined, key: FilterKey): number {
    throw new Error("public-skeleton: not implemented");
}
/**
 * Property type filter values — matches the union declared in the backend
 * `properties.schema.ts` (`apartment | hotel | hostel | camping`).
 */
export type PropertyTypeFilter = 'all' | 'apartment' | 'hotel' | 'hostel' | 'camping';
export const PROPERTY_TYPE_FILTERS: readonly PropertyTypeFilter[] = ['all', 'apartment', 'hotel', 'hostel', 'camping'] as const;
/**
 * Moderation filter — server-side query clauses are in `buildQuery` of
 * `PropertiesUI.tsx`. `none` means "don't apply a moderation filter".
 */
export type ModerationFilter = 'none' | 'pending' | 'approved' | 'rejected';
export const MODERATION_FILTERS: readonly ModerationFilter[] = ['none', 'pending', 'approved', 'rejected'] as const;
/**
 * Channex sync-status filter — `none` skips the clause; `linked` matches
 * properties with a `channexPropertyId` (regardless of sync status);
 * `unlinked` matches those without one.
 */
export type SyncStatusFilter = 'none' | 'synced' | 'out_of_sync' | 'failed' | 'never' | 'linked' | 'unlinked';
export const SYNC_STATUS_FILTERS: readonly SyncStatusFilter[] = ['none', 'linked', 'unlinked', 'synced', 'out_of_sync', 'failed', 'never'] as const;
export type DialogTarget = {
    id: string;
    name: string;
    channexPropertyId?: string;
} | null;
/**
 * Composite filter shape for the popover-driven filter surface (Fix 4).
 * Tabs are NOT part of this — they remain a separate navigation primitive
 * because they map 1:1 to backend `byStatus` / `byModeration` / `byChannexSync`
 * stat buckets and are orthogonal to dropdown filters.
 */
export interface PropertiesFilters {
    type: PropertyTypeFilter;
    moderation: ModerationFilter;
    sync: SyncStatusFilter;
    ownerId: string; // 'all' | userId
}
/** Fields the container may patch via useUpdateProperty. */
export type PropertyUpdateInput = Partial<Pick<Property, 'status' | 'coverPhoto' | 'title'>>;
export type PropertyMutationOptions<T = Property> = {
    onSuccess?: (result: T) => void;
    onError?: (error: Error) => void;
};
/**
 * A policy drafted in `PolicyDrawer` but not yet persisted — created via
 * `createPolicy` only at property-form submit time (F5 in the create/edit
 * form spec). `localId` is a client-only key for list rendering/removal.
 */
export type DraftPolicy = {
    localId: string;
    data: PolicyCreateData;
};
/**
 * Same drafting pattern as `DraftPolicy`, for `TaxDrawer`.
 *
 * `sourceTaxId` is set when the draft was created by ATTACHING an existing
 * tax from the selector view (rather than authoring a fresh one in the
 * drawer's create-mode). On submit we skip `createTax` for these drafts
 * and just attach the source id — otherwise every selector pick would
 * duplicate the source tax row in Mongo.
 */
export type DraftTax = {
    localId: string;
    data: TaxCreateData;
    /** `_id` of the tax row this draft was attached from (selector path only). */
    sourceTaxId?: string;
};
/** An existing policy attached to the property in edit mode, shown as a removable chip by id only (no in-place editing — see PropertyFormContainer). */
export type ExistingPolicyRef = {
    _id: string;
    /** `true` for system-seeded defaults — surfaces the "System default" badge in the form, and the policy is read-only (manager can't edit, superadmin can via the policies list). Mirrors the BE `Policy.isSystem` flag (F1). */
    isSystem?: boolean;
    generalPolicy?: {
        title: string;
        currency: string;
        checkInFrom: string;
        checkInTo: string;
        checkOutFrom: string;
        checkOutTo: string;
        selfCheckIn: boolean;
        maxGuests: number;
        onlyAdults: boolean;
        infantMaxAge?: number;
        childrenMaxAge?: number;
    };
    petsPolicy?: {
        petsPolicyType: 'no-pets' | 'pets-allowed' | 'pets-allowed-with-arrengements' | 'assistive-animals-only';
        nonRefundablePetFee?: number;
        refundableDeposit?: number;
    };
    smokingPolicy?: {
        smokingPolicyType: 'no-smoking' | 'smoking-allowed' | 'smoking-in-permitted-areas-only';
    };
    internetPolicy?: {
        internetPolicyType: 'no-internet' | 'wired' | 'wifi';
        coverage?: 'entire-property' | 'public-areas' | 'some-rooms' | 'business-center';
        paymentType?: 'free' | 'paid';
        cost?: number;
    };
    parkingPolicy?: {
        parkingPolicyType: 'none' | 'on-site' | 'locations-nearby';
        parkingReservationType?: 'no-reservation-needed' | 'reservation-needed' | 'not-available';
        parkingPropertyType?: 'public' | 'private';
        paymentType?: 'free' | 'paid';
        cost?: number;
    };
    cleaningPolicy?: {
        enhancedCleaning?: boolean;
        partnerHygieneLink?: string;
        cleaningPractisesDescription?: string;
    };
    cancellationPolicy?: {
        title: string;
        currency: string;
        guaranteePaymentType: 'non-required' | 'based-at-nights' | 'based-at-percent' | 'fixed-amount-per-booking' | 'fixed-amount-per-room';
        guaranteePaymentAmount?: number;
        guaranteePaymentCancel?: boolean;
        guaranteePaymentCollectBeforeDays?: number;
        afterReservationPolicyType: 'free' | 'non-refundable' | 'pre-payment-is-non-refundable' | 'night-based' | 'percent-based';
        afterReservationPolicyAmount?: number;
        deadlineBasedCancellation?: boolean;
        deadlineBasedCancellationDeadlineType?: 'hours' | 'days';
        deadlineBasedCancellationDeadlineAmount?: number;
        deadlineBasedCancellationType?: 'cancellation-not-refundable' | 'deadline-based';
        deadlineBasedCancellationMode?: 'percent' | 'nights';
        deadlineBasedCancellationPenalty?: number;
        nonShowPolicyType: 'default' | 'total-price';
    };
    createdBy: string;
    createdAt: number;
    updatedAt: number;
};
/** An existing tax attached to the property in edit mode, shown as a removable chip by id only. */
export type ExistingTaxRef = {
    _id: string;
    /** `true` for system-seeded defaults — surfaces the "System default" badge in the form, and the tax is read-only (manager can't edit, superadmin can via the taxes list). Mirrors the BE `Tax.isSystem` flag (F1). */
    isSystem?: boolean;
    title: string;
    type: string;
    logic: string;
    taxType: string;
    currency: string;
    amount: number;
    maxNights: number;
    skipNights: number;
    applicableDateRanges: TaxDateRange[];
    propertyIds: string[];
    /** Synced Channex UUID — present once `syncTaxSetForProperty` has provisioned the row on the upstream side. */
    channexId?: string;
    createdBy: string;
    value: number;
    createdAt: number;
    updatedAt: number;
};

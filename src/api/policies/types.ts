export type PetsPolicyType = 'no-pets' | 'pets-allowed' | 'pets-allowed-with-arrengements' | 'assistive-animals-only';
export type SmokingPolicyType = 'no-smoking' | 'smoking-allowed' | 'smoking-in-permitted-areas-only';
export type InternetPolicyType = 'no-internet' | 'wired' | 'wifi';
export type InternetCoverage = 'entire-property' | 'public-areas' | 'some-rooms' | 'business-center';
export type PaymentType = 'free' | 'paid';
export type ParkingPolicyType = 'none' | 'on-site' | 'locations-nearby';
export type ParkingReservationType = 'no-reservation-needed' | 'reservation-needed' | 'not-available';
export type ParkingPropertyType = 'public' | 'private';
export type GuaranteePaymentType = 'non-required' | 'based-at-nights' | 'based-at-percent' | 'fixed-amount-per-booking' | 'fixed-amount-per-room';
export type AfterReservationPolicyType = 'free' | 'non-refundable' | 'pre-payment-is-non-refundable' | 'night-based' | 'percent-based';
export type DeadlineBasedCancellationDeadlineType = 'hours' | 'days';
export type DeadlineBasedCancellationType = 'cancellation-not-refundable' | 'deadline-based';
export type DeadlineBasedCancellationMode = 'percent' | 'nights';
export type NonShowPolicyType = 'default' | 'total-price';

export interface GeneralPolicy {
    title: string;
    currency: string;
    checkInFrom: string;
    checkInTo: string;
    checkOutFrom: string;
    checkOutTo: string;
    selfCheckIn: boolean;
    maxGuests: number;
    onlyAdults: boolean;
    infantMaxAge: number;
    childrenMaxAge: number;
}

export interface PetsPolicy {
    petsPolicyType: PetsPolicyType;
    nonRefundablePetFee: number;
    refundableDeposit: number;
}

export interface SmokingPolicy {
    smokingPolicyType: SmokingPolicyType;
}

export interface InternetPolicy {
    internetPolicyType: InternetPolicyType;
    coverage?: InternetCoverage;
    paymentType?: PaymentType;
    cost?: number;
}

export interface ParkingPolicy {
    parkingPolicyType: ParkingPolicyType;
    parkingReservationType?: ParkingReservationType;
    parkingPropertyType?: ParkingPropertyType;
    paymentType?: PaymentType;
    cost?: number;
}

export interface CleaningPolicy {
    enhancedCleaning?: boolean;
    partnerHygieneLink?: string;
    cleaningPractisesDescription?: string;
}

export interface CancellationPolicy {
    title: string;
    currency: string;
    guaranteePaymentType: GuaranteePaymentType;
    guaranteePaymentAmount?: number;
    guaranteePaymentCancel?: boolean;
    guaranteePaymentCollectBeforeDays?: number;
    afterReservationPolicyType: AfterReservationPolicyType;
    afterReservationPolicyAmount?: number;
    deadlineBasedCancellation?: boolean;
    deadlineBasedCancellationDeadlineType?: DeadlineBasedCancellationDeadlineType;
    deadlineBasedCancellationDeadlineAmount?: number;
    deadlineBasedCancellationType?: DeadlineBasedCancellationType;
    deadlineBasedCancellationMode?: DeadlineBasedCancellationMode;
    deadlineBasedCancellationPenalty?: number;
    nonShowPolicyType: NonShowPolicyType;
}

export interface Policy {
    _id: string;
    generalPolicy?: GeneralPolicy;
    petsPolicy?: PetsPolicy;
    smokingPolicy?: SmokingPolicy;
    internetPolicy?: InternetPolicy;
    parkingPolicy?: ParkingPolicy;
    cleaningPolicy?: CleaningPolicy;
    cancellationPolicy?: CancellationPolicy;
    createdBy: string;
    createdAt: number;
    updatedAt: number;
    /**
     * System-seeded defaults (read-only for non-superadmin). Surfaces in
     * the FE list as a "System default" badge and pre-selects the row
     * on property create (F2 transparency — operator sees what's
     * attached instead of having it auto-attach server-side).
     */
    isSystem?: boolean;
}

export interface PolicyCreateData {
    generalPolicy?: GeneralPolicy;
    petsPolicy?: PetsPolicy;
    smokingPolicy?: SmokingPolicy;
    internetPolicy?: InternetPolicy;
    parkingPolicy?: ParkingPolicy;
    cleaningPolicy?: CleaningPolicy;
    cancellationPolicy?: CancellationPolicy;
}

/** Patch payload for `updatePolicy` — same shape as create; the backend treats both as the same write. */
export type PolicyUpdateData = PolicyCreateData;

export interface FetchPoliciesQuery {
    query?: {
        _id?: string;
        $limit?: number;
        $skip?: number;
        $sort?: {
            createdAt?: number;
            updatedAt?: number;
        };
        /**
         * Server-side title filter for the policies list. Pass a plain
         * string for an exact match or `{ $regex, $options }` for
         * case-insensitive substring search. The backend validates the
         * key against `policiesQueryProperties` — the FE sends
         * `'generalPolicy.title'` (dotted path) because the schema
         * doesn't expose a top-level `title` field on `Policy`. Mirrors
         * `FetchTaxesQuery.title`.
         */
        title?: string | { $regex: string; $options: string };
        /**
         * Dotted-path filter for the nested `generalPolicy.title` field.
         * Preferred over `title` because `Policy` doesn't expose `title`
         * at the top level. Use `{ $regex, $options: 'i' }` for
         * case-insensitive search.
         */
        'generalPolicy.title'?: string | { $regex: string; $options: string };
        /**
         * Server-side owner filter — matches `Policy.createdBy`. Feathers
         * passes a plain string id straight through to the query
         * validator. Mirrors `FetchTaxesQuery.query.createdBy`.
         */
        createdBy?: string;
        /**
         * Filter to system-seeded defaults only — used by the
         * property-create flow to pre-fill the form with the default
         * policy (F2 transparency). Backend schema accepts `isSystem`
         * as a query field (added in the default-policy/tax feature).
         */
        isSystem?: boolean;
    };
}

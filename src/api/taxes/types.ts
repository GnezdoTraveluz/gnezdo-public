export type TaxType = 'inclusive' | 'exclusive';
export type TaxLogic = 'percent' | 'per-night' | 'per-booking' | 'per-person' | 'per-room' | 'per-room-per-night' | 'per-person-per-night';
export type TaxKind = 'tax' | 'city-tax' | 'fee';

export interface TaxDateRange {
    after: number;
    before: number;
}

export interface Tax {
    _id: string;
    title: string;
    type: TaxType;
    logic: TaxLogic;
    taxType: TaxKind;
    currency: string;
    amount: number;
    maxNights?: number;
    skipNights?: number;
    // NOTE: backend field name is misspelled ("applicaple" not "applicable") — kept verbatim to match the API payload.
    applicapleDateRanges?: TaxDateRange[];
    propertyIds?: string[];
    /** Synced Channex UUID — present once `syncTaxSetForProperty` has provisioned the row on the upstream side. */
    channexId?: string;
    createdBy: string;
    createdAt: number;
    updatedAt: number;
    /**
     * System-seeded defaults (read-only for non-superadmin). Surfaces
     * in the FE list as a "System default" badge and pre-selects the
     * row on property create (F2 transparency — operator sees what's
     * attached instead of having it auto-attach server-side).
     */
    isSystem?: boolean;
}

export interface TaxCreateData {
    title: string;
    type: TaxType;
    logic: TaxLogic;
    taxType: TaxKind;
    currency: string;
    amount: number;
    maxNights?: number;
    skipNights?: number;
    // NOTE: backend field name is misspelled ("applicaple" not "applicable") — kept verbatim to match the API payload.
    applicapleDateRanges?: TaxDateRange[];
    propertyIds?: string[];
    /** Synced Channex UUID — present once `syncTaxSetForProperty` has provisioned the row on the upstream side. */
    channexId?: string;
}

/** Patch payload for `updateTax` — same shape as create; the backend treats both as the same write. */
export type TaxUpdateData = TaxCreateData;

export interface FetchTaxesQuery {
    query?: {
        _id?: string;
        $limit?: number;
        $skip?: number;
        $sort?: {
            createdAt?: number;
            updatedAt?: number;
            title?: number;
        };
        title?: string | { $regex: string; $options: string };
        /**
         * Server-side owner filter — matches `Tax.createdBy`. Feathers
         * passes a plain string id straight through to the query
         * validator. Mirrors `FetchPoliciesQuery.query.createdBy`.
         */
        createdBy?: string;
        /**
         * Filter to system-seeded defaults only — used by the
         * property-create flow to pre-fill the form with the default
         * policy + tax (F2 transparency). Backend schema accepts
         * `isSystem` as a query field (added in the default-policy/tax
         * feature).
         */
        isSystem?: boolean;
    };
}

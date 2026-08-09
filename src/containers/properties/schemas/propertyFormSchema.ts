import { parsePhoneNumber } from 'libphonenumber-js/min';
import { z } from 'zod';
export const propertyTypeValues = ['apartment', 'hotel', 'hostel', 'camping'] as const;
export type PropertyType = (typeof propertyTypeValues)[number];
/**
 * Client-side hard limits for every free-text property field. Mirrors
 * typical backend column widths so the form fails fast (with a clear
 * inline `FormMessage`) instead of bouncing a server-side 400 on submit.
 * Each limit has a paired `maxLength` on the rendered input — see
 * `GeneralSection`, `LocationSection`, `ContentSection`.
 *
 * The numbers are generous (typical hotel name lengths, generous
 * description caps) but bounded. Backend may be stricter; tightening
 * here is safe, loosening requires a backend round-trip.
 */
const FIELD_LIMITS = {
    title: 120,
    phone: 30,
    email: 254,
    website: 500,
    address: 250,
    postalCode: 20,
    city: 80,
    region: 80,
    description: 2000,
    importantInfo: 2000,
    /** Prices are stored as plain numbers on the wire. Cap keeps extreme
        inputs from producing 10^20 values somewhere downstream. */
    priceMax: 10000000,
    /** Upper bound for room count — typical boutique stay tops out at a few
        hundred; 1000 leaves headroom for hostels / resorts while still
        bounding the input. */
    roomsMax: 1000,
    /** Upper bound for adults / children per room. Boutique stays seldom
        exceed single-digit occupancy; 20 is a generous cap. */
    occupancyMax: 20
} as const;
/**
 * Stable, explicit type for the form's submitted payload. Defining this
 * as a plain interface (instead of `z.infer<typeof schema>`) lets the
 * schema be a runtime factory (`buildPropertyFormSchema(t)`) without
 * forcing every consumer to thread the translator through their imports.
 *
 * The shape mirrors the validator's output — including optional fields
 * (`status`, `policyId`, `taxIds`, `ownerId`) whose `.optional()` on the
 * schema maps to `| undefined` here.
 */
export interface PropertyFormValues {
    title: string;
    defaultCurrency: string;
    type: PropertyType;
    email: string;
    phone: string;
    website?: string;
    country: string;
    timezone: string;
    postalCode: string;
    region: string;
    city: string;
    address: string;
    latitude: number;
    longitude: number;
    contentSettings: {
        description: string;
        importantInfo: string;
        facilities: string[];
        imageIds: string[];
    };
    settings: {
        priceSettings: {
            // Optional on create — the PricingSection hides the field in
            // create mode and the FE/BE schemas both accept undefined.
            // On edit they're required by UX convention (operator wants
            // to tighten the band) but the TS + zod types stay loose
            // for back-compat with old data that may lack these fields.
            minPrice?: number;
            maxPrice?: number;
            /** Base price applied to Channex's Standard Rate on manager sync. */
            defaultPrice: number;
        };
        /**
         * Optional room occupancy block. When set, the manager's approval
         * + sync path creates a `Standard Room` on Channex using these values.
         * Visible to every role — the sync remains manager-gated server-side.
         */
        roomConfig?: {
            rooms: number;
            adultOccupancy: number;
            childOccupancy: number;
        };
    };
    status?: 'active' | 'inactive' | 'archived';
    policyId?: string;
    taxIds?: string[];
    ownerId?: string;
}
/**
 * Translator shape — accepts the same call signature as next-intl's
 * `t` function (with optional interpolation params) without forcing the
 * schema module to depend on `next-intl`. This keeps the schema usable
 * from server contexts (where `useTranslations` is unavailable) and
 * makes the translator an explicit dependency injection.
 */
export type Translator = (key: string, values?: Record<string, string | number>) => string;
/**
 * Build the property-form schema with localized error messages.
 *
 * Each validator's `message` argument is provided by the caller-supplied
 * translator, so the schema ships no English strings — when the locale
 * changes, the form rebuilds the schema and the next validation emits the
 * correct language.
 */
export function buildPropertyFormSchema(t: Translator) {
    throw new Error("public-skeleton: not implemented");
}
export { FIELD_LIMITS };

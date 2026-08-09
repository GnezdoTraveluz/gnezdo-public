import { FILTER_KEYS, MODERATION_FILTERS, PROPERTY_TYPE_FILTERS, SYNC_STATUS_FILTERS, type FilterKey, type ModerationFilter, type PropertiesFilters, type PropertyTypeFilter, type SyncStatusFilter } from '../types';
export interface ParsedPropertiesSearchParams {
    filters: PropertiesFilters;
    tab: FilterKey;
    page: number;
    search: string;
}
/**
 * Parses the URL search params for the /properties route into a single
 * composite shape that the page component and the client container can both
 * consume. Mirrors `parseBookingFilters` in
 * `app/.../bookings/parseBookingSearchParams.ts:7`.
 *
 * Anything missing / unknown falls back to the default for that field —
 * `tab='all'`, `type='all'`, `moderation='none'`, `sync='none'`, `ownerId='all'`,
 * `page=1`, `search=''`.
 */
export function parsePropertiesFilters(sp: {
    [key: string]: string | undefined;
} | undefined): ParsedPropertiesSearchParams {
    throw new Error("public-skeleton: not implemented");
}

import { bookingStatusValues } from '@/containers/bookings/utils/bookingStatus';
import { DEFAULT_SORT, parseSort, toFeathersSort } from '@/containers/bookings/utils/sort';
import type { BookingStatus } from '@/api/bookings/types';
import type { BookingFilters } from '@/containers/bookings/types';
export { DEFAULT_SORT };
/**
 * Parses the staff-only `?ownerId=<userId>` filter. Client callers are
 * ignored — `resolvePropertiesScope` already pins them to their own listings,
 * and the dropdown isn't rendered for them so there's no UI to honour the
 * param anyway. Returns the trimmed id, or `null` for staff with no filter
 * set (so the SSR `forcedOwnerId` falls back to the role-derived scope).
 */
export function parseOwnerFilter(searchParams: {
    [key: string]: string;
} | undefined, role: string | null | undefined): string | null {
    throw new Error("public-skeleton: not implemented");
}
/** Shared by both bookings routes (`/bookings` calendar and `/bookings/list`) so filter parsing stays identical across the two SSR entry points. */
export function parseBookingFilters(searchParams: {
    [key: string]: string;
}): BookingFilters {
    throw new Error("public-skeleton: not implemented");
}
/**
 * Parses the visible calendar range from URL — falls back to the configured
 * anchor (`month` = current calendar month, default; `today` = today + 42d)
 * when missing or invalid. The URL is the source of truth so back/forward
 * navigations re-render the same viewport.
 *
 * `anchor: 'today'` is used by the rates & availability page, whose
 * `monthBounds(reference)` helper starts at `startOfDay(today)` — the SSR
 * fallback must match the client default or the first paint would re-anchor
 * on the 1st of the month and visibly jump to today once the client
 * hydrates. The bookings page keeps the calendar-month anchor because its
 * operator UX centres on full months.
 */
export function parseCalendarRange(searchParams: {
    [key: string]: string;
} | undefined, options: {
    anchor?: 'month' | 'today';
} = {}): {
    rangeStart: number;
    rangeEnd: number;
} {
    throw new Error("public-skeleton: not implemented");
}
/** Parses the `sort` searchParam (`field:dir`) into a Feathers `$sort` clause, defaulting to `dates.start:desc`. Only used by the list route. */
export function parseSortFeathers(raw: string | undefined): {
    sort: string;
    feathersSort: Record<string, 1 | -1>;
} {
    throw new Error("public-skeleton: not implemented");
}
export function currentMonthRange(): {
    rangeStart: number;
    rangeEnd: number;
} {
    throw new Error("public-skeleton: not implemented");
}
/** Today-anchored range — `startOfDay(today)` + 42 days, matching the client
 *  `monthBounds(reference)` helper in `BookingsRatesUI.tsx:46`. Keeps the
 *  SSR seed and the client default byte-identical so hydration doesn't
 *  visibly re-anchor the viewport. */
export function currentTodayRange(): {
    rangeStart: number;
    rangeEnd: number;
} {
    throw new Error("public-skeleton: not implemented");
}

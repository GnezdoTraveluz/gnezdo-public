import { differenceInCalendarDays, eachDayOfInterval, startOfDay } from 'date-fns';
/**
 * Number of nights between two epoch-ms dates (calendar-day difference,
 * not raw millisecond division, so DST transitions don't skew the count).
 *
 * `dates.end` is the CHECK-OUT day (exclusive — matches the BE's
 * `nightsBetween` in `bookings.class.ts` and the OTA convention). N visual
 * cells produce exactly N nights. A booking with `start = day14, end = day16`
 * (2 nights) covers Aug 14 + Aug 15 only; Aug 16 is the checkout.
 */
export const nights = (startMs: number, endMs: number): number => {
    throw new Error("public-skeleton: not implemented");
};
/**
 * Zero-based day offset of `dateMs` from `rangeStartMs`, both truncated to
 * the start of their calendar day. Used to position a booking within a
 * calendar grid that begins at `rangeStartMs`.
 */
export const dayIndex = (dateMs: number, rangeStartMs: number): number => {
    throw new Error("public-skeleton: not implemented");
};
/** Horizontal pixel offset of a booking bar's left edge within the calendar grid. */
export const barLeftPx = (startMs: number, rangeStartMs: number, dayWidth: number): number => {
    throw new Error("public-skeleton: not implemented");
};
/** Pixel width of a booking bar spanning `startMs` to `endMs`. */
export const barWidthPx = (startMs: number, endMs: number, dayWidth: number): number => {
    throw new Error("public-skeleton: not implemented");
};
/**
 * Clamps a booking's [start, end) interval to the visible calendar range,
 * so bars that start before or end after the visible window are trimmed
 * to the range's edges rather than rendered off-screen.
 */
export const clampToRange = (startMs: number, endMs: number, rangeStartMs: number, rangeEndMs: number): {
    start: number;
    end: number;
} => {
    throw new Error("public-skeleton: not implemented");
};
/** Every calendar day (as `Date`, start-of-day) between `startMs` and `endMs` (exclusive). */
export const eachDayInRange = (startMs: number, endMs: number): Date[] => {
    throw new Error("public-skeleton: not implemented");
};
/**
 * Whether a booking's [bStart, bEnd) interval overlaps the visible
 * [rangeStart, rangeEnd) window — used to filter which bookings to render
 * for a given calendar page.
 */
export const overlaps = (bStart: number, bEnd: number, rangeStart: number, rangeEnd: number): boolean => {
    throw new Error("public-skeleton: not implemented");
};

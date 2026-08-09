import { LABEL_WIDTH_PX, ROW_HEIGHT_PX } from './constants';
export type BookingsCalendarPresentation = 'desktop' | 'mobile-all-properties';
export interface BookingsCalendarMetrics {
    labelWidth: number;
    dayWidth: number;
    rowHeight: number;
    /** Zero means callers keep their existing visible-span navigation. */
    navigationStepDays: number;
}
export const MOBILE_LABEL_WIDTH_PX = 128;
export const MOBILE_DAY_WIDTH_PX = 56;
export const MOBILE_ROW_HEIGHT_PX = 64;
export const MOBILE_NAVIGATION_STEP_DAYS = 7;
export function getBookingsCalendarMetrics(presentation: BookingsCalendarPresentation, desktopDayWidth = 40): BookingsCalendarMetrics {
    throw new Error("public-skeleton: not implemented");
}

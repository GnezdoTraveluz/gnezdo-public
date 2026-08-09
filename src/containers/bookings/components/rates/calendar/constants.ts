/**
 * Layout constants shared across the calendar sub-components. Kept local to
 * `components/calendar/` since nothing outside the calendar needs them.
 */
export const LABEL_WIDTH_PX = 224;
export const ROW_HEIGHT_PX = 56;
export const HEADER_HEIGHT_PX = 52;
export const ONE_DAY_MS = 24 * 60 * 60 * 1000;

/** Sensible zoom presets (px/day) exposed by the toolbar's zoom control. */
export const ZOOM_LEVELS = [28, 40, 64] as const;

/** Phone metrics keep the selected property's identity while preserving a 44px+ cell hit area. */
export const MOBILE_LABEL_WIDTH_PX = 104;
export const MOBILE_DAY_WIDTH_PX = 56;
export const MOBILE_ROW_HEIGHT_PX = 64;

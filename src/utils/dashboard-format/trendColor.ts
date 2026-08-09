/**
 * Promoted from `src/containers/dashboard/utils/trendColor.ts` (CLAUDE.md
 * 2-container rule — used by `containers/dashboard/*` and `containers/reports/*`).
 */
import type { Trend } from '@/api/dashboard/types';
/**
 * Maps a trend direction to a CSS class for accent color.
 *  - up   -> sage (warm green)
 *  - down -> clay  (warm red)
 *  - flat -> muted
 */
export const trendClass = (trend: Trend): string => {
    throw new Error("public-skeleton: not implemented");
};
/**
 * Returns the arrow glyph for a trend.
 */
export const trendArrow = (trend: Trend): string => {
    throw new Error("public-skeleton: not implemented");
};
/**
 * Returns the tailwind opacity class to use for sparkline/color underlays
 * given a trend (used by KpiCard emphasis).
 */
export const trendEmphasis = (trend: Trend): 'high' | 'low' | 'none' => {
    throw new Error("public-skeleton: not implemented");
};

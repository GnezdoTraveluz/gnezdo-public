/**
 * Promoted from `src/containers/dashboard/utils/sparklineWindow.ts` (CLAUDE.md
 * 2-container rule — used by `containers/dashboard/*` and `containers/reports/*`).
 */
/**
 * Sparkline window helper — returns the last N points of a series so KPI
 * cards always show the most recent trend regardless of the selected
 * global period.
 */
export const sparklineWindow = (points: ReadonlyArray<number>, max = 14): number[] => {
    throw new Error("public-skeleton: not implemented");
};
/**
 * Computes the min/max range used to scale a sparkline. Including 0 if the
 * data is positive-only so the line sits naturally inside the frame.
 */
export const sparklineDomain = (points: ReadonlyArray<number>): [
    number,
    number
] => {
    throw new Error("public-skeleton: not implemented");
};

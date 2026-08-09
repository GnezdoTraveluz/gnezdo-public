/**
 * Cross-container dashboard formatters (CLAUDE.md promotion rule).
 *
 * Re-exports live here so consumers can write
 *   `import { fmtMoney } from '@/utils/dashboard-format';`
 * instead of reaching into individual files.
 */

export { fmtMoney, fmtPct, fmtDelta, fmtCompact, fmtCompactCurrency, convertAmount, fmtConverted } from './fmtMoney';
export { fmtDateShort, fmtTimeAgo } from './fmtDate';
export { trendClass, trendArrow, trendEmphasis } from './trendColor';
export { sparklineWindow, sparklineDomain } from './sparklineWindow';

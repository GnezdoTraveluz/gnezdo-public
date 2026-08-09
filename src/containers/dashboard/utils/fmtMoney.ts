// Promoted to `@/utils/dashboard-format/fmtMoney` (CLAUDE.md 2-container rule).
// New consumers should import from there. This file is kept as a re-export
// shim so existing dashboard imports keep working during the migration.
export { fmtMoney, fmtPct, fmtDelta, fmtCompact, fmtCompactCurrency, convertAmount, fmtConverted } from '@/utils/dashboard-format/fmtMoney';

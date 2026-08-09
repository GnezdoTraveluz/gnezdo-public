/**
 * Promoted from `src/containers/dashboard/utils/fmtMoney.ts` (CLAUDE.md
 * 2-container rule — used by `containers/dashboard/*` and `containers/reports/*`).
 *
 * Canonical currency formatter for the whole app. Single source of truth:
 * every `fmtMoney` / `fmtCurrency` call site delegates here.
 *
 * Format is intentionally non-locale-aware for currency display: every
 * surface — dashboards, reports, charts, property cards, bookings — emits
 * the same `$5,943.00` / `₽5,943.00` / `UZS 1,273,900` shape regardless of
 * the user's UI locale. The `Intl.NumberFormat` we build uses
 * `currencyDisplay: 'narrowSymbol'`, which collapses to the ISO code for
 * currencies without a narrow glyph (UZS, KZT, etc.) and to the 3-letter
 * code under all other conditions for the user's locale — keeping the
 * shape stable across locales avoids the "5 943,00 $" Russian-suffix
 * ambiguity and the duplicate-currency-label look on the property card.
 *
 * `fmtPct`, `fmtDelta`, `fmtCompact` and `fmtCompactCurrency` keep their
 * locale parameter because they're numbers / compact currency, not full-
 * width currency display.
 */
const CURRENCY_FORMATTER = new Map<string, Intl.NumberFormat>();
const currencyFormatter = (currency: string): Intl.NumberFormat => {
    throw new Error("public-skeleton: not implemented");
};
/**
 * Format a numeric amount as currency. Locale is intentionally ignored —
 * canonical en-US shape for every caller.
 *
 * @param amount  Major-unit amount (e.g. 5943 for $5,943.00).
 * @param currency 3-letter ISO currency code (e.g. `'USD'`, `'RUB'`, `'UZS'`).
 */
export const fmtMoney = (amount: number, currency: string = 'USD'): string => {
    throw new Error("public-skeleton: not implemented");
};
/**
 * Formats a percentage with one decimal place and a `%` suffix.
 */
export const fmtPct = (value: number, locale = 'en-US'): string => {
    throw new Error("public-skeleton: not implemented");
};
/**
 * Formats a signed delta like `+4.0 pp` (percentage points) or `-2.5%`.
 */
export const fmtDelta = (value: number, unit: 'pp' | '%' = '%', locale = 'en-US'): string => {
    throw new Error("public-skeleton: not implemented");
};
/**
 * Compact number — e.g. 12_480_000 -> `12.5M`, used when space is tight.
 */
export const fmtCompact = (value: number, locale = 'en-US'): string => {
    throw new Error("public-skeleton: not implemented");
};
/**
 * Compact number with currency style — e.g. 12_480_000 UZS → `12.5M UZS`,
 * 1_234_567 RUB → `1.2M ₽`. Mirrors `fmtMoney` fraction-digit behaviour
 * and uses `currencyDisplay: 'narrowSymbol'` for visual parity.
 */
export const fmtCompactCurrency = (value: number, currency: string = 'USD', locale = 'en-US'): string => {
    throw new Error("public-skeleton: not implemented");
};
/**
 * Pure FX conversion: `amount * rates[from] / rates[to]`.
 *
 * The `rates` table is `ratesToUzs` shape (number of `to-units` per 1 unit of
 * `from` currency), matching the backend's `getRatesMap` contract — i.e.
 * `rates['USD'] = 12739` means "1 USD = 12739 UZS", so to convert 100 USD to
 * UZS: `100 * 12739 / 1 = 1_273_900`. Falls back to the input amount when
 * either rate is missing or the currency pair is identical — callers should
 * treat identity as "no rates loaded yet" rather than as an error.
 */
export const convertAmount = (amount: number, from: string, to: string, rates: Record<string, number>): number => {
    throw new Error("public-skeleton: not implemented");
};
/**
 * Format a converted amount in the target currency with full currency style.
 * `locale` is preserved on the public signature for backward compatibility
 * but ignored — currency display always uses the canonical en-US shape.
 */
export const fmtConverted = (amount: number, from: string, to: string, rates: Record<string, number>, _locale = 'en-US'): string => {
    throw new Error("public-skeleton: not implemented");
};

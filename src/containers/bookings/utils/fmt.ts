/** Short date formatting, e.g. "Jul 6" — used in calendar headers and compact rows. */
export const fmtDateShort = (ms: number, locale?: string): string => {
    throw new Error("public-skeleton: not implemented");
};
/** Formats a [startMs, endMs) stay as "Jul 6 – Jul 9". */
export const fmtDateRange = (startMs: number, endMs: number, locale?: string): string => {
    throw new Error("public-skeleton: not implemented");
};
/**
 * Day heading for the mobile agenda — full weekday + day number, e.g.
 * "Monday, July 6". Locale-aware.
 */
export const fmtDayHeading = (date: Date, locale?: string): string => {
    throw new Error("public-skeleton: not implemented");
};
/**
 * Compact day heading for continuation days in the mobile agenda — drops
 * the weekday since it repeats every seven days. e.g. "6 July".
 */
export const fmtDayHeadingShort = (date: Date, locale?: string): string => {
    throw new Error("public-skeleton: not implemented");
};
/**
 * Split a currency-formatted amount into its display value + ISO code, so
 * rate cells can stack a bold numeric value (e.g. "$1,234") above a small
 * muted currency caption (e.g. "USD"). Currencies without a narrow glyph
 * (UZS, KZT) collapse the code into the symbol position — we detect that
 * case via a leading `${code} ` prefix and emit just the number for the
 * value, letting the caption carry the code.
 *
 * Strips the `.00` suffix from whole-dollar amounts so "$87.00" becomes
 * "$87" — a typical hotel rate cell (40px wide) cannot fit "$87.00" at
 * the legibility floor of `text-sm font-bold tabular-nums`, but "$87"
 * fits with breathing room. Half-cent values (e.g. "$87.50") keep their
 * fractional part so no precision is lost for non-whole rates. Mirrors
 * `fmtMoney`'s fraction-digit rule: UZS gets 0, everything else 2.
 */
export function fmtRateParts(amount: number, currency: string): {
    value: string;
    code: string;
} {
    throw new Error("public-skeleton: not implemented");
}
/**
 * Currency formatting via the canonical `fmtMoney` (en-US shape regardless
 * of user locale — see `src/utils/dashboard-format/fmtMoney.ts`). The FX
 * conversion step (booking currency → display currency) is preserved; the
 * formatting step is delegated to keep one source of truth.
 *
 * When `convert` is provided, the amount is first converted from
 * `bookingCurrency` (the entity's intrinsic currency) to the supplied
 * `displayCurrency`, then formatted via `fmtMoney`. Callers that don't have
 * FX rates available can omit `convert` to get the original-currency
 * formatting.
 */
import { fmtMoney } from '@/utils/dashboard-format';
export const fmtCurrency = (amount: number, currency: string, _locale?: string, options?: {
    bookingCurrency?: string;
    displayCurrency?: string;
    convert?: (amount: number, from: string, to: string) => number;
}): string => {
    throw new Error("public-skeleton: not implemented");
};

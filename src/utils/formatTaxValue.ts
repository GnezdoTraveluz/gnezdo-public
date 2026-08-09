import type { TaxLogic } from '@/api/taxes/types';
/**
 * Format a tax amount for display, choosing between a percentage
 * representation and a currency amount based on the tax's `logic`.
 *
 * - `percent` → "45%" (the amount is a percentage rate, not money).
 * - everything else → "45 USD" / "$45" / etc — the amount is a
 *   monetary value expressed in the tax's currency.
 *
 * Designed for property-form chip rows, the tax selector list, and the
 * taxes table — three render sites that previously all showed the raw
 * `{amount} {currency}` shape and mis-displayed percentage taxes as
 * currency values.
 *
 * Defensive about malformed inputs:
 * - `amount` that is `NaN`, `undefined`, or `null` renders as `—` so a
 *   half-loaded row from a stale socket update doesn't show "NaN USD".
 * - `currency` is trimmed; if empty, only the numeric amount is shown.
 *   This keeps the percent path ("45%") clean even if the row's
 *   currency somehow drops out.
 */
export function formatTaxValue(amount: number | undefined | null, logic: TaxLogic | string | undefined, currency: string | undefined): string {
    throw new Error("public-skeleton: not implemented");
}

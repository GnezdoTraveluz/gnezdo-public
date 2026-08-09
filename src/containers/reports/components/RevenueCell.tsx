'use client';
import { fmtMoney } from '@/utils/dashboard-format';
interface RevenueCellProps {
    /** Optional converted total in the user's display currency. */
    displayAmount?: {
        currency: string;
        amount: number;
    } | null | undefined;
    /** The display currency code — used as a fallback label. */
    currencyDisplay: string;
    /** Source value used only as a fallback when `displayAmount` is missing. */
    fallbackAmount?: number | null;
}
/**
 * Renders a single monetary figure in the user's selected display currency.
 *
 * - Primary: `displayAmount` formatted with `displayAmount.currency` when its
 *   currency matches the user's `currencyDisplay` (the selected currency).
 * - Fallback: `fallbackAmount` formatted with `currencyDisplay`.
 *
 * Native-currency breakdowns are intentionally NOT rendered — the reports
 * surface must show a single converted figure so the user sees one currency
 * per cell.
 */
export function RevenueCell({ displayAmount, currencyDisplay, fallbackAmount }: RevenueCellProps) {
    throw new Error("public-skeleton: not implemented");
}

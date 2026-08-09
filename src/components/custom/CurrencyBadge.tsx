import * as React from 'react';
import { cn } from '@/lib/utils';
export type CurrencyBadgeVariant = 'default' | 'inline' | 'muted';
interface CurrencyBadgeProps extends Omit<React.ComponentProps<'span'>, 'children'> {
    /** 3-letter ISO currency code, e.g. `USD`, `RUB`, `UZS`. Rendered uppercase. */
    currency: string;
    /** Visual style — defaults to a small outlined chip. */
    variant?: CurrencyBadgeVariant;
    /** Optional secondary hint shown after the code (e.g. "orig: RUB"). */
    hint?: string;
    /** Hide the badge while keeping the slot (e.g. when `currency` is empty). */
    hidden?: boolean;
}
const VARIANT_CLASSES: Record<CurrencyBadgeVariant, string> = {
    default: 'inline-flex items-center gap-1 rounded-md border border-border bg-card px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider tabular-nums text-foreground/80',
    inline: 'inline-flex items-center font-mono text-[11px] font-semibold uppercase tracking-wider tabular-nums text-muted-foreground',
    muted: 'inline-flex items-center font-mono text-[10px] uppercase tracking-wider tabular-nums text-muted-foreground/70'
};
/**
 * Consistent currency code chip. Used everywhere a price-bearing number is
 * rendered without an inline `Intl.NumberFormat({ style: 'currency' })` so
 * every price in the app carries the same visual currency anchor.
 */
export function CurrencyBadge({ currency, variant = 'default', hint, hidden, className, ...props }: CurrencyBadgeProps) {
    throw new Error("public-skeleton: not implemented");
}

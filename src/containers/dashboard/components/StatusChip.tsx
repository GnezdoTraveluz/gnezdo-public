import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';
export type StatusChipVariant = 'confirmed' | 'pending' | 'cancelled' | 'draft';
interface StatusChipProps {
    variant: StatusChipVariant;
    children: ReactNode;
    size?: 'sm' | 'default';
    icon?: ReactNode;
    className?: string;
    /**
     * Override the locale-aware label rendering. By default the children
     * are rendered verbatim; pass `aria-label` via this prop for
     * localized announcements on icon-only chips.
     */
    ariaLabel?: string;
}
/**
 * State-coded chip used across the dashboard. Color is reserved for
 * state, never decoration — every chip pairs color with a text label
 * (WCAG 1.4.1, never color alone).
 *
 * Variants (per DESIGN.md "The State Is Color Rule"):
 *  - confirmed: positive / synced / active
 *  - pending:   awaiting action / pending sync
 *  - cancelled: failed / blocked / revoked
 *  - draft:     informational / neutral
 */
export function StatusChip({ variant, children, size = 'default', icon, className, ariaLabel }: StatusChipProps) {
    throw new Error("public-skeleton: not implemented");
}
const variantClassMap: Record<StatusChipVariant, string> = {
    confirmed: 'text-[hsl(var(--primary))] bg-[hsl(var(--secondary)/0.12)] border-[hsl(var(--secondary)/0.20)]',
    pending: 'text-[hsl(var(--primary))] bg-[hsl(var(--cta)/0.18)] border-[hsl(var(--cta)/0.30)]',
    cancelled: 'text-destructive bg-destructive/10 border-destructive/20',
    draft: 'text-muted-foreground bg-muted border-transparent'
};

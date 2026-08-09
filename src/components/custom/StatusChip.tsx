'use client';
import { AlertCircle, CheckCircle2, CircleDashed, Hourglass } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ComponentType, SVGProps } from 'react';
/**
 * State-coded status chip — DESIGN.md §5 "Status Chip".
 *
 * Status appears as a chip, never as a colored word. The chip carries
 * state-coded color AND an icon AND a text label so color is never the
 * sole signal (PRODUCT.md a11y rule).
 *
 * Palette (matches `.impeccable/design.json`):
 *   - `confirmed` → Forest ink on Fern @12% tint (approved / synced / active)
 *   - `pending`   → Forest ink on Honey Gold @18% tint (awaiting action)
 *   - `cancelled` → Brick on Brick @10% tint (failed / rejected / blocked)
 *   - `draft`     → Stone Gray on Sage Mist (informational)
 *
 * Color comes from semantic tokens (`bg-cta/15`, `bg-secondary/15`,
 * `bg-destructive/10`, `bg-muted`) so the chip stays in sync with the
 * global theme without per-instance hex.
 */
export type StatusChipTone = 'confirmed' | 'pending' | 'cancelled' | 'draft';
interface StatusChipProps {
    tone: StatusChipTone;
    label: string;
    /** Optional className passthrough for size/layout tweaks at the call site. */
    className?: string;
    /** When true, render the icon-only affordance. Label still exposed to AT. */
    iconOnly?: boolean;
}
const TONE_CLASSES: Record<StatusChipTone, string> = {
    // Honey Gold / 18% — state-coded pending per DESIGN.md §2 "Honey Gold is
    // also the pending/awaiting-action color".
    pending: 'border-cta/30 bg-cta/15 text-primary',
    // Fern / 12% — confirmed / approved / synced.
    confirmed: 'border-secondary/30 bg-secondary/15 text-primary',
    // Brick / 10% — failed / rejected / blocked. Text uses Brick (state-coded),
    // never the background fills (DESIGN.md "The State Is Color Rule").
    cancelled: 'border-destructive/30 bg-destructive/10 text-destructive',
    // Sage Mist — informational / draft.
    draft: 'border-transparent bg-muted text-muted-foreground'
};
const TONE_ICONS: Record<StatusChipTone, ComponentType<SVGProps<SVGSVGElement>>> = {
    pending: Hourglass,
    confirmed: CheckCircle2,
    cancelled: AlertCircle,
    draft: CircleDashed
};
export function StatusChip({ tone, label, className, iconOnly = false }: StatusChipProps) {
    throw new Error("public-skeleton: not implemented");
}

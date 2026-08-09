'use client';
import { Link2Off } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Card, CardContent } from '@/components/ui/card';
import { type UserRole } from '@/containers/auth/types';
interface BookingsLinkedEmptyProps {
    /**
     * The current user record. The "contact your manager" CTA only renders
     * when the caller's role is `client` — staff (manager / super_admin)
     * are the ones who *do* the linking, so showing them a "contact your
     * manager" line would be wrong. When omitted the component behaves as
     * the non-CTA variant (no `client_cta` sentence).
     */
    currentUserRole?: UserRole;
}
/**
 * Empty-state card shown on `/bookings` and `/bookings/rates` when the
 * caller's visible property list is empty after the channex-link filter
 * (`channexPropertyId: { $nin: [null, ''] }`, applied at the SSR layer).
 *
 * Visual language follows the design system documented in `DESIGN.md`:
 *   - Surface: `bg-background` (Paper White) so the card matches the
 *     sidebar — body lives at Linen, sidebar at Paper White, and empty
 *     states read as belonging to the same surface the user is already
 *     working on.
 *   - Border: `border border-border` (Sage Mist) — the only divider
 *     between Linen and Paper White surfaces, per the "shadow at rest is
 *     forbidden" rule. The card never uses `shadow-sm` at rest.
 *   - Icon: `Link2Off` from lucide, 32px, `text-muted-foreground` —
 *     reads as a deliberately-tonal seat for the symbol instead of an
 *     assertive error icon.
 *   - Typography: Onest `text-xl font-semibold tracking-tight` headline,
 *     `text-sm text-muted-foreground` body — mirrors the canonical
 *     `PropertiesEmpty` card.
 *
 * The CTA sentence (`bookings.linked_empty.client_cta`) is gated to the
 * `client` role via the `currentUserRole` prop — it tells the operator
 * to reach out to their manager to wire up the channex integration. For
 * staff, the headline + body alone are enough; staff know why nothing is
 * linked.
 */
export function BookingsLinkedEmpty({ currentUserRole }: BookingsLinkedEmptyProps) {
    throw new Error("public-skeleton: not implemented");
}

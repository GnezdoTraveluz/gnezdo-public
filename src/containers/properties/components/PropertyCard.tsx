'use client';
import { Archive, CheckCircle2, ChevronLeft, ChevronRight, CircleDot, CircleSlash, Clock, Home as HomeIcon, Hourglass, Info, Loader2, MapPin, Power, PowerOff, RefreshCw, XCircle } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { memo, useEffect, useMemo, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { fmtMoney } from '@/containers/dashboard/utils/fmtMoney';
import { isClient, isManager, isSuperadmin, type Role } from '@/lib/rbac/roles';
import { can } from '@/lib/rbac/subjects';
import { cn } from '@/lib/utils';
import { getCity, getRegion } from '@/utils/getLocation';
import { computeChannexAwaitingActivation, computeChannexOutOfSyncSignal } from '../utils/channexSyncBadge';
import type { Property, PropertyImage } from '@/api/properties/types';
interface CardLabels {
    approve: string;
    activate: string;
    deactivate: string;
    /** Archive (soft-delete) — super_admin only. */
    archive: string;
    prevImage: string;
    nextImage: string;
    details: string;
    priceNotSet: string;
    perNight: string;
    ownerLabel: string;
    updatedPrefix: string;
    updatedJustNow: string;
    /** Composite state chip — reused labels from the old per-dimension set.
     *  Priority order resolves the dominant state (see `compositeState`). */
    statusActive: string;
    statusInactive: string;
    statusArchived: string;
    moderationPending: string;
    moderationRejected: string;
    channexSynced: string;
    channexOutOfSync: string;
    channexFailed: string;
    /**
     * Drift vs Channex — local edits not yet pushed (`lastSyncedAt <
     * updatedAt`). Display-only; does not change the filter/stats
     * buckets keyed off `channexSyncStatus`. See
     * `utils/channexSyncBadge.ts`.
     */
    channexOutOfSyncDirty: string;
    /** Action button — see details navigates to the edit page. */
    seeDetails: string;
    sync: string;
}
interface PropertyCardProps {
    property: Property;
    ownerName?: string;
    /** True while the approve mutation is in flight against this card.
     *  Per-action so the operator can still trigger Sync / Toggle / Archive
     *  while Approve is pending. */
    pendingApprove?: boolean;
    /** True while an activate/deactivate ('update') mutation is in flight
     *  against this card. */
    pendingToggle?: boolean;
    /** True while the archive mutation is in flight against this card. */
    pendingArchive?: boolean;
    /** Display currency from the global cookie; prices converted into it. */
    displayCurrency: string;
    /** FX-rates converter. Hoisted from `useFxRates()` at the parent level
     *  so a single hook call threads down to all cards instead of one
     *  hook call per card. */
    convert: (amount: number, from: string, to: string) => number;
    /**
     * SSR-resolved role from `currentUser.role`. Consumed directly rather
     * than via `useRole()` to avoid the post-mount flash — the parent owns
     * the role derivation so every RBAC-gated control renders correctly
     * on first paint.
     */
    role: Role;
    labels: CardLabels;
    onOpen: () => void;
    onApprove?: () => void;
    onActivate: () => void;
    onDeactivate: () => void;
    onDelete: () => void;
    /** Triggered when the manager clicks "Sync with Channex" — only visible for approved + linked properties. (manager + super_admin) */
    onSyncChannex?: () => void;
    /** Whether the sync-with-channex button is currently in flight. */
    syncingChannex?: boolean;
    /**
     * Mark the card's hero image as priority (eager + high fetch priority).
     * Pass true for the first 1-2 cards in the visible viewport — those
     * are the LCP candidates and benefit most from skipping lazy-loading.
     */
    priority?: boolean;
}
/* ────────── helpers ────────── */
/**
 * Format a price in the *display* currency. The property may carry prices in
 * any currency; we convert via `convert` (FX-rates table from
 * `useFxRates`) before formatting so the rendered string aligns with the
 * user's display-currency cookie.
 */
function formatDisplayPrice(value: number, fromCurrency: string, toCurrency: string, _locale: string, convert: (amount: number, from: string, to: string) => number): string {
    throw new Error("public-skeleton: not implemented");
}
/* ────────── subcomponents ────────── */
/**
 * Resolve the property's *dominant* operational state into a single chip.
 *
 * Replaces the legacy 3-chip stack (Status + Moderation + Sync). One state
 * wins by priority; the others go silent. Healthy cards carry one neutral
 * "Live" / "Synced" chip so the chip row never reads as empty, but the
 * operator can never confuse a healthy property with a broken one because
 * three Forest chips no longer drown the signal.
 *
 * Priority is set by *what action the operator owes*:
 *   1. Pending moderation — workflow gate, blocks downstream action.
 *   2. Rejected — workflow blocked, owner must edit + resubmit.
 *   3. Sync failed — operator action required (retry / edit).
 *   4. Out of sync — awaiting sync (passive but flagged).
 *   5. Archived — terminal, low-priority (still informative).
 *   6. Inactive — deactivated, won't appear in distribution.
 *   7. Synced + approved + active — healthy with channel link.
 *   8. Approved + active (no channex) — healthy without channel link.
 */
type CompositeVariant = 'forest' | 'honey' | 'brick' | 'stone';
interface CompositeState {
    label: string;
    variant: CompositeVariant;
    icon: React.ReactNode;
    /** Animate the icon (used for out-of-sync to signal "awaiting"). */
    spin?: boolean;
}
function compositeState(property: Property, labels: CardLabels, role: Role): CompositeState | null {
    throw new Error("public-skeleton: not implemented");
}
/**
 * One chip per card — the dominant operational state. State-coded colors per
 * DESIGN.md "Status Chip" spec: Forest ink on Fern tint (confirmed/active),
 * Honey-Gold tint (awaiting action), Brick on Brick tint (blocked),
 * Stone Gray on Sage Mist (informational). Flat — no backdrop blur, no
 * shadow at rest. Border is the edge.
 */
const VARIANT_CLASSES: Record<CompositeVariant, string> = {
    forest: 'border border-secondary/30 bg-secondary/15 text-primary',
    honey: 'border border-cta/30 bg-cta/15 text-primary',
    brick: 'border border-destructive/30 bg-destructive/10 text-destructive',
    stone: 'border border-border bg-muted text-muted-foreground'
};
function CompositeStateBadge({ state }: {
    state: CompositeState;
}) {
    throw new Error("public-skeleton: not implemented");
}
interface ImageCarouselProps {
    images: PropertyImage[];
    alt: string;
    index: number;
    onIndexChange: (next: number) => void;
    prevLabel: string;
    nextLabel: string;
    /** Already-resolved counter string from `t('stays.photos', { current, total })`. */
    counterLabel: string;
    /** First-card priority hint — propagates to <img> loading + fetchPriority. */
    priority?: boolean;
}
function ImageCarousel({ images, alt, index, onIndexChange, prevLabel, nextLabel, counterLabel, priority }: ImageCarouselProps) {
    throw new Error("public-skeleton: not implemented");
}
/* ────────── main component ────────── */
/**
 * Editorial-style property card. Image-forward with bottom gradient overlay
 * that carries the title + location. Body is a single column with a
 * mono-typeset price block, an inline stat row, and an owner/updated meta
 * footer. Action row at the very bottom.
 */
/**
 * Implementation — wrapped with `React.memo` at the bottom of the file.
 * Parent (`PropertiesUI`) builds inline arrows for every callback each
 * render; a custom comparator ignores the callback identities and only
 * invalidates when the underlying data / RBAC / pending states change.
 * That keeps expensive card work (FxRates, type lookup, translations)
 * off the critical path during filter / tab / socket updates.
 */
function PropertyCardImpl({ property, ownerName, pendingApprove, pendingToggle, pendingArchive, displayCurrency, convert, labels, onOpen, onApprove, onActivate, onDeactivate, onDelete, onSyncChannex, syncingChannex, role, priority }: PropertyCardProps) {
    throw new Error("public-skeleton: not implemented");
}
/**
 * Comparator: skip re-render when the only changes are callback identities
 * (`onOpen`, `onApprove`, …) or the labels object. Both behave identically
 * across renders — the callbacks always do the same thing for the same
 * `property._id`, and the `labels` content is locale-pinned and stable.
 *
 * We DO invalidate on: the property object itself, pending/syncing flags,
 * role, display currency, and priority (since priority changes the <img>
 * loading attribute, which the browser tracks).
 */
function arePropsEqual(prev: PropertyCardProps, next: PropertyCardProps): boolean {
    throw new Error("public-skeleton: not implemented");
}
export const PropertyCard = memo(PropertyCardImpl, arePropsEqual);

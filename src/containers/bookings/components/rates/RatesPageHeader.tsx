'use client';
import { RefreshCw } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { ClientUserSwitcher } from './ClientUserSwitcher';
import { RatesPropertySwitcher } from './RatesPropertySwitcher';
interface RatesPageHeaderProps {
    /** Title shown at the top of the rates page. */
    title: string;
    /** Linked properties for the picker — full list, not just the
     *  currently-selected one. Empty list disables the switcher. */
    availableProperties: Array<{
        _id: string;
        title: string;
        city?: string;
    }>;
    /** Selected property local id (matches `availableProperties[]._id`). */
    currentPropertyId?: string;
    /** Property pick callback — fires when the operator picks a different
     *  property from the dropdown. URL-scoped via the parent (no cookie). */
    onPick: (propertyId: string) => void;
    /** Property clear callback — fires when the operator picks the
     *  "All properties" entry from the dropdown. URL-scoped via the parent. */
    onClearProperty?: () => void;
    /** Staff-only client-user picker. Rendered only when `clientUsers`
     *  is provided AND has at least one entry. */
    clientUsers?: Array<{
        id: string;
        fullName?: string | null;
        email?: string | null;
    }>;
    /** Selected client user id (manager / super_admin only). */
    currentClientUserId?: string;
    /** Client pick callback — fires when the operator picks a different
     *  client user from the dropdown. URL-scoped via the parent. */
    onClientPick?: (clientUserId: string) => void;
    /** Client-user clear callback — fires when the operator picks the
     *  "All clients" entry. URL-scoped via the parent. */
    onClearClientUser?: () => void;
    /** Operator-explicit refresh callback. */
    onRefresh: () => void;
    /** True while a fetch is in flight — disables the button and
     *  swaps the icon for a spinner. */
    refreshPending: boolean;
    /** Epoch ms of the last successful ARI fetch — drives the
     *  "Last refreshed at HH:MM" subtitle. `null` until the
     *  first successful fetch resolves. */
    lastRefreshedAt: number | null;
    /** When true, swap the subtitle for the "Last refresh failed"
     *  copy so the operator doesn't see a stale timestamp after a
     *  fetch error. Resets on the next successful fetch. */
    fetchError?: boolean;
    /** Force-hide the property picker. Used by the container to drop
     *  the in-page `<RatesPropertySwitcher>` for client role, where the
     *  sidebar's `PropertySwitcher` is the canonical selection surface
     *  (the page reads the `selectedPropertyId` cookie SSR-side). */
    disablePropertyPicker?: boolean;
}
/** Format an epoch-ms timestamp as a wall-clock string in the user's
 *  local timezone. Locale-neutral HH:MM so the subtitle doesn't flicker
 *  with the active `useTranslations` locale and stays compact. */
function formatWallClock(epochMs: number): string {
    throw new Error("public-skeleton: not implemented");
}
/**
 * Top-of-page header for `/bookings/rates`. Always-visible at the top
 * of the calendar so the operator can:
 *   - see the page title at a glance;
 *   - switch the active property via `<RatesPropertySwitcher>`
 *     (URL-scoped — does NOT touch the system-wide `selectedPropertyId`
 *     cookie used by the sidebar / `/properties` page);
 *   - trigger a manual refresh via the prominent Refresh button +
 *     "Last refreshed at HH:MM" subtitle.
 *
 * The refresh button is `size="lg"` (40px) + `variant="default"`
 * (forest-floor primary) so it reads as the dominant action on the
 * surface per the Boutique Concierge design system.
 *
 * Timestamp policy: a STATIC wall-clock time, not a 1s ticker. The
 * previous implementation rendered "Last refreshed 17s ago" with a
 * live 1s `setInterval`, which (a) registered as a countdown to the
 * next auto-refresh and (b) re-rendered the header every second for
 * no perceivable benefit. The wall-clock time answers the same
 * question — "when was this last fetched?" — without the cognitive
 * noise of a perpetually-rising number.
 */
export function RatesPageHeader({ title, availableProperties, currentPropertyId, onPick, onClearProperty, clientUsers, currentClientUserId, onClientPick, onClearClientUser, onRefresh, refreshPending, lastRefreshedAt, fetchError, disablePropertyPicker = false }: RatesPageHeaderProps) {
    throw new Error("public-skeleton: not implemented");
}

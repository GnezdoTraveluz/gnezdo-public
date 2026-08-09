'use client';
import { startOfDay } from 'date-fns';
import { Loader2, Lock, RefreshCw } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useCallback, useEffect, useMemo, useRef, useState, useTransition } from 'react';
import { toast } from 'sonner';
import { fetchChannexAriCurrent } from '@/api/channex/fetchChannexAriCurrent';
import { fetchChannexChannelMappings } from '@/api/channex/fetchChannexChannelMappings';
import { apiServices } from '@/api/services';
import { type OwnerOption } from '@/components/custom/OwnerFilter';
import { SelectedPropertyChip } from '@/components/custom/SelectedPropertyChip';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useCurrencyRefresh } from '@/hooks/useCurrencyRefresh';
import { Can } from '@/lib/rbac/Can';
import { toCanonicalRole, type Role } from '@/lib/rbac/roles';
import { cn } from '@/lib/utils';
import feathersClient from '@/services/feathersClient';
import { useBookingsViewport } from '../../hooks/useBookingsViewport';
import { eachDayInRange } from '../../utils/bookingCalendar';
import { BookingsLinkedEmpty } from '../BookingsLinkedEmpty';
import { BulkUpdateDrawer } from './BulkUpdateDrawer';
import { ONE_DAY_MS } from './calendar/constants';
import { ZOOM_LEVELS } from './calendar/constants';
import { LABEL_WIDTH_PX, ROW_HEIGHT_PX } from './calendar/constants';
import { RatesCalendar } from './calendar/RatesCalendar';
import { ChannexSyncBacklogIndicator } from './ChannexSyncBacklogIndicator';
import { RateCellModal } from './RateCellModal';
import { RatesPageHeader } from './RatesPageHeader';
import { useBulkUpdate } from './useBulkUpdate';
import { useChannexFullSync } from './useChannexFullSync';
import { useQueuedRates } from './useQueuedRates';
import { useRateEdit } from './useRateEdit';
import { computeRangeSeed } from './utils/computeRangeSeed';
import type { RatesCalendarProps } from './calendar/RatesCalendar';
import type { RateCellCurrentRestrictions } from './types';
import type { ChannexAriCurrent } from '@/api/channex/types';
import type { Property } from '@/api/properties/types';
import type { UserData } from '@/containers/auth/types';
const DEFAULT_DAY_WIDTH = 40;
/**
 * Default visible range for the rates / availability calendar. Anchors
 * to **today** (start-of-day) rather than the 1st of the month so the
 * first paint always shows the operator's actionable window — past
 * dates are unreachable from the rate modal anyway, so showing them
 * wastes the viewport. The visible span is ~6 weeks: a forward month
 * plus a tail into the next month for week-boundary alignment.
 */
function monthBounds(reference: Date): {
    start: number;
    end: number;
} {
    throw new Error("public-skeleton: not implemented");
}
interface BookingsRatesUIProps {
    /** SSR-seeded ARI rows keyed by the local property `_id`. Realtime
     *  events merge into this; range changes trigger a refetch. */
    initialAriByProperty: Record<string, ChannexAriCurrent['rows']>;
    /** Properties visible to the current role. In single-property mode
     *  this is always length 0 (no selection yet) or length 1. */
    properties: Property[];
    /** Full list of linked properties for the picker + header dropdown. */
    availableProperties: Property[];
    currentUser?: UserData;
    /** Server-known visible-range bounds. */
    initialRangeStart?: number;
    initialRangeEnd?: number;
    /** Server-computed role — drives RBAC synchronously with no flicker. */
    role?: Role;
    /** SSR-resolved `?propertyId=` value (string | null). Single source
     *  of truth for which property the calendar renders. */
    selectedPropertyId?: string | null;
    /** SSR-parsed `?ownerId=` — staff-only filter scoping to a single client. */
    initialOwnerFilter?: string | null;
    /** Client-role users (manager / super_admin only) for the owner dropdown. */
    clientUsers?: OwnerOption[];
    /** SSR-resolved `?clientUserId=` (manager / super_admin only). Drives
     *  Step 1 of the wizard. When null AND role is staff, the operator
     *  lands on ClientUserStep. */
    selectedClientUserId?: string | null;
    /** Display name for `selectedClientUserId` — fetched SSR-side from the
     *  client list, used in the PropertyStep scope footer + the stepper
     *  header. */
    selectedClientName?: string | null;
    /** Properties whose batch fetch returned empty due to rate-limit
     *  drain. Surfaced via `RatesCalendar`'s rate-limit empty state with
     *  a "Retry now" CTA. */
    initialTimedOut?: string[];
    /** SSR-resolved labels for the "please pick a property" empty state.
     *  Set when no property is selected AND at least one linked
     *  property exists — triggers picker render. */
    pickerLabels?: {
        selectProperty: string;
        switcherPlaceholder: string;
        switcherSection: string;
        switcherEmpty: string;
        pickerTitle: string;
        pickerSubtitle: string;
        pickerAction: string;
    };
    /** Whether at least one channel mapping for the selected property has
     *  `availabilityConfigured === true`. Gates the availability-not-configured
     *  banner. */
    availabilityConfigured?: boolean;
    /** In-page gate payload. When set, renders a banner INSIDE the
     *  page shell (above the calendar) instead of replacing the page
     *  with `RatesGatePlaceholder`. Manager / super_admin only — the
     *  page already short-circuits to a full placeholder for client
     *  role upstream. The page header (with user + property pickers)
     *  stays visible so the operator can switch away from a property
     *  that has no channel mapping without a round-trip back to the
     *  dashboard. */
    channexGate?: {
        blocked: true;
        propertyId: string;
        propertyTitle: string;
        role: 'manager' | 'super_admin';
        /** Deep-link href on the channex list page. Includes
         *  `?propertyId=<localId>&action=openConfig` so the list can
         *  expand the owner row and pulse the matching "Open config"
         *  button. */
        channexListHref: string;
    };
}
/** Stamp `channexPropertyId` onto each row so the calendar can group by it. */
type AriRowWithChannex = ChannexAriCurrent['rows'][number] & {
    channexPropertyId: string;
};
/** Build the per-property `Map<isoDate, ARI row>` from a row array. Hoisted so
 *  both the initial seed and the merge-on-event path use the exact same shape. */
const buildPropertyRowsMap = (rows: ChannexAriCurrent['rows']): Map<string, ChannexAriCurrent['rows'][number]> => {
    throw new Error("public-skeleton: not implemented");
};
/**
 * Smart parent for `/bookings/rates`. Mirrors `BookingsUI.tsx` structurally —
 * same range/zoom state shape, same URL persistence pattern, same
 * last-fetched-state refetch guard, same socket-realtime merge shape — minus
 * everything bookings-specific (no filters, no search, no header stats, no
 * create drawer, no agenda mobile view).
 *
 * Range changes drive a per-property `fetchChannexAriCurrent` fan-out
 * (`Promise.allSettled`) so one failing property never blocks the others.
 * Realtime `channex/ari` events merge into the same `ariByProperty` map for
 * optimistic updates. A monotonically-increasing `fetchRequestId` ref guards
 * against stale writes when an older fetch resolves after a newer one.
 */
export default function BookingsRatesUI({ initialAriByProperty, properties, availableProperties, currentUser, initialOwnerFilter, clientUsers = [], selectedClientUserId, initialTimedOut, initialRangeStart, initialRangeEnd, role, selectedPropertyId, availabilityConfigured = false, channexGate }: BookingsRatesUIProps) {
    throw new Error("public-skeleton: not implemented");
}
/**
 * Bug 15 — initial-load skeleton for `/bookings/rates`. Renders instead
 * of `<RatesCalendar>` while the first client ARI fetch is in flight AND
 * the SSR seed came back empty (the typical case is SSR populated the
 * grid, so the skeleton never paints — but on a stale navigation / cold
 * cache / SSR fetch failure, this keeps the surface from showing an
 * empty grid the user would mistake for "no data yet").
 *
 * Mirrors the real calendar's two-surface layout (toolbar + sticky day
 * header + virtualized rows) so the layout doesn't shift when the grid
 * mounts. Per the project design system, shadow is forbidden at rest —
 * surfaces separate via Sage Mist border + Paper White only. The
 * animated shimmer is a `bg-muted/60` pulse, not a CSS animation that
 * could read as "fancy" against the rest of the page.
 */
export function RatesCalendarSkeleton({ dayWidth, rangeStart, rangeEnd, propertiesCount }: {
    dayWidth: number;
    rangeStart: number;
    rangeEnd: number;
    propertiesCount: number;
}) {
    throw new Error("public-skeleton: not implemented");
}

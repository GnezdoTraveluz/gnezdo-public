'use client';
import { Clock, Hourglass, Link2, Link2Off, XCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { isManager, isSuperadmin, type Role } from '@/lib/rbac/roles';
import { cn } from '@/lib/utils';
import type { FilterKey } from '../types';
export interface PropertiesFiltersLabels {
    all: string;
    active: string;
    inactive: string;
    archived: string;
    pending: string;
    synced: string;
    unsynced: string;
    failed: string;
    /** Short label for the staff-only "Channel sync" sub-row header. */
    channelSync: string;
    /** Accessible name for the primary status filter group. The aria-label
     *  lives on the group (not on each toggle) so screen readers announce
     *  "Filter by status" once when the operator enters the group, then
     *  announce each filter as an `aria-pressed` toggle. */
    statusFilter: string;
}
interface PropertiesFiltersProps {
    /** Active tab (navigation primitive — separate from dropdown filters). */
    tab: FilterKey;
    onTabChange: (next: FilterKey) => void;
    /** Per-tab counts from the backend `stats` payload. `undefined` while loading. */
    counts: Partial<Record<FilterKey, number>>;
    /**
     * SSR-resolved role from `currentUser.role`. Consumed directly rather
     * than via `useRole()` to avoid the post-mount flash — see
     * `PropertiesUI` for the same pattern.
     */
    role: Role;
    labels: PropertiesFiltersLabels;
}
/** Tabs gated to manager + super_admin (read-only context for superadmin). `pending` moved to all-roles per Fix 5. */
const STAFF_TABS = new Set<FilterKey>(['synced', 'unsynced', 'failed']);
/** Primary-row tabs (operator-actionable status views). Channel-sync tabs
 *  move to a labeled sub-row to give the primary row breathing room and
 *  push the most actionable filter (`pending`) toward the left. */
const PRIMARY_TABS = new Set<FilterKey>(['all', 'active', 'inactive', 'pending', 'archived']);
/**
 * Stateless — status tab cluster (primary row + channel-sync sub-row).
 *
 * The dropdown filter popover (`PropertiesFiltersMenu`) used to live here
 * too, but the type/moderation/sync filters weren't actionable in the
 * day-to-day operator flow. The owner filter has been promoted to the
 * `PropertiesHeader` next to search; this component now only renders the
 * tabs.
 *
 * Two-tier hierarchy:
 *   1. Primary row — status tabs everyone sees: all · active · inactive ·
 *      pending · archived. Operators open the page to act on `pending`
 *      first; placing it as the 4th visible tab is the heart of the fix.
 *   2. Channel-sync sub-row — manager + super_admin only: synced · unsynced
 *      · failed. Labeled with a small "Channel sync" header so the operator
 *      reads the sub-row as a distinct dimension, not just "more tabs."
 *
 * Tabs (RBAC, role derived from the SSR-resolved `role` prop):
 *   - all · active · inactive · pending · archived — visible to every role
 *   - synced · unsynced · failed — manager + super_admin only (Channex sync is operational)
 *   - archived is hidden for managers unless there are pending-moderation records;
 *     superadmin (read-only context) and clients always see it.
 *
 * Each tab carries a server-aggregated count badge from the
 * `properties-stats` backend hook.
 *
 * Clients see only the basic status tabs + the page-level search header.
 */
export function PropertiesFilters({ tab, onTabChange, counts, role, labels }: PropertiesFiltersProps) {
    throw new Error("public-skeleton: not implemented");
}

'use client';
import { format, parseISO } from 'date-fns';
import { Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { fetchChannexChannelMappings } from '@/api/channex/fetchChannexChannelMappings';
import { type ChannexChannelMapping, type ChannexReconcileCalendar } from '@/api/channex/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { appRoutes } from '@/config/appRoutes';
import { useChannexTranslations } from '@/hooks/useTranslations';
import { isManager as isManagerRole, isSuperadmin as isSuperadminRole, type Role } from '@/lib/rbac/roles';
import { cn } from '@/lib/utils';
import { MappingActivationChip } from './MappingActivationChip';
interface ReconcileContainerProps {
    /** Local property `_id` — used as the routing key in the channex sub-page. */
    propertyId: string;
    /** Channex UUID — required to look up the channel mapping row. */
    channexPropertyId: string;
    /** Property title (shown as the header). */
    propertyTitle: string;
    /** SSR-resolved role for the activate-button gate. */
    role: Role;
}
/**
 * Pre-activation review + activate channel-mapping flow.
 *
 * Loads two things on mount:
 *   1. `getChannelMappings({ propertyId })` — finds the mapping row by
 *      `channexPropertyId` to read its current `activationStatus`.
 *   2. `buildReconcileCalendar({ propertyId, days: 60 })` — 60-day preview
 *      of booking-blocked days so the operator can sanity-check before
 *      flipping the channel to `live`.
 *
 * If the mapping is already `live`, we hide the activate button and show
 * the "already live" message; if it's `pending_review | ready` (or
 * missing entirely), the activate button is shown and an
 * `activationStatus: 'live'` PATCH is issued via
 * `setActivationStatus({ channexMappingId })`.
 *
 * SSR-friendly: parent page (`/channex/[propertyId]/reconcile/page.tsx`)
 * handles the role gate and property fetch. This component is presentational.
 */
export function ReconcileContainer({ propertyId, channexPropertyId, propertyTitle, role }: ReconcileContainerProps) {
    throw new Error("public-skeleton: not implemented");
}
/* ── local helpers ──────────────────────────────────────────────────────── */
/**
 * Thin wrapper around the BE custom verb `buildReconcileCalendar`. Kept
 * inline (vs. its own `src/api/channex/buildChannexReconcileCalendar.ts`
 * file) because the response is only consumed by this component — promoting
 * it would add a wrapper without a second consumer (see container-vs-global
 * rule).
 */
async function fetchReconcileCalendar({ propertyId, days }: {
    propertyId: string;
    days: number;
}): Promise<ChannexReconcileCalendar> {
    throw new Error("public-skeleton: not implemented");
}
/**
 * Thin wrapper around the BE custom verb `setActivationStatus`. Same
 * rationale as `fetchReconcileCalendar` above — single consumer, kept local.
 */
async function setMappingActivationStatus({ channexMappingId, activationStatus }: {
    channexMappingId: string;
    activationStatus: 'live';
}): Promise<unknown> {
    throw new Error("public-skeleton: not implemented");
}

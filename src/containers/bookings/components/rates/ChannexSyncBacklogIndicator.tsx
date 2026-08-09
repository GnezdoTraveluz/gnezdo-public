'use client';
import { AlertCircle, AlertTriangle } from 'lucide-react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { useCallback, useEffect, useRef, useState } from 'react';
import { fetchChannexAriOutbox } from '@/api/channex/fetchChannexAriOutbox';
import { fetchChannexSyncState } from '@/api/channex/fetchChannexSyncState';
import { type Property } from '@/api/properties/types';
import { apiServices } from '@/api/services';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { useIsClient, useIsSuperadmin } from '@/hooks/useRole';
import { cn } from '@/lib/utils';
import feathersClient from '@/services/feathersClient';
interface ChannexSyncBacklogIndicatorProps {
    /** Optional refetch trigger — bumped when FullSync completes so the badge
     *  re-reads the outbox immediately without waiting for the next socket
     *  event. */
    refreshToken?: number;
    /** Properties visible on the page — provides the destination of the
     *  "open Tasks tab" link. Falls back to `/channex` when none are
     *  available. */
    properties?: Property[];
}
type BacklogSnapshot = {
    pending: number;
    parked: number;
    oldestMs: number | null;
    thresholdMs: number;
} | null;
/** Lightweight client-side indicator for the Channex outbox backlog.
 *
 *  PR-12 — also surfaces an AGE alert (audit Mode 4: "Channex down 1h").
 *  When `oldestPendingSyncAt` is older than `backlogAgeAlertMs` (BE
 *  config, default 60min), the badge switches from neutral grey to a
 *  destructive tone + clock icon so the operator notices a silent
 *  stall. Threshold comes from the BE so ops can tune it per env
 *  (`CHANNEX_BACKLOG_AGE_ALERT_MS`) without an FE deploy.
 *
 *  PR-N — splits the count into two pills:
 *  - **pending** (amber): rows waiting for a limiter token. Source is
 *    `channex_ari_outbox` with `status: 'pending'`. These are NOT
 *    failures — they're just queued behind a saturated bucket.
 *  - **parked** (red): rows that Channex returned 200-with-warnings for,
 *    or whose payload failed a non-transient validation. These need an
 *    operator's eyes; the previous single-grey pill hid them.
 *
 *  When both counts are zero, the indicator renders nothing (happy path
 *  is silent — no badge noise when sync is healthy).
 *
 *  Implementation notes:
 *  - Real-time refresh: subscribes to `channex/ari` service
 *    `created` / `patched` / `removed` events. Any outbox mutation
 *    triggers a refetch immediately — no 30s wait, no double-fetch on
 *    every mount.
 *  - Polling fallback: a 60s `setInterval` refetches ONLY if at least
 *    one socket event landed in the previous 60s window. Empty-queue
 *    steady-state cost is zero fetches. The timer is the safety net
 *    for missed events on a flaky socket reconnect (Feathers auto-
 *    reconnects, but a missed `patched` during the disconnect window
 *    would otherwise leave the badge stale).
 *  - Renders nothing at `null` (initial) and `(pending === 0 && parked === 0)`
 *    so the happy path is silent.
 *  - Errors are swallowed silently; a transient query failure must not
 *    flash an "N rows" badge at the operator.
 *  - `refreshToken` prop lets the parent re-poll immediately after a
 *    FullSync completes so the badge can show the new backlog without
 *    waiting for the next socket event.
 *  - Clicking the badge group navigates to the linked property's Tasks
 *    tab (`/channex/{propertyId}?tab=tasks`). Falls back to `/channex`
 *    when no linked property is available. */
export function ChannexSyncBacklogIndicator({ refreshToken, properties }: ChannexSyncBacklogIndicatorProps) {
    throw new Error("public-skeleton: not implemented");
}

'use client';
import { useCallback, useState } from 'react';
import { enqueueChannexFullSync } from '@/api/channex/enqueueChannexFullSync';
import { getLastFullSyncAt } from '@/api/channex/getLastFullSyncAt';
export type FullSyncPhase = 'idle' | 'running' | 'done';
const FULL_SYNC_COOLDOWN_MS = 24 * 60 * 60 * 1000;
/**
 * Per-user throttle map keyed by user id. Two operators kicking off
 * Full Sync at the same moment race the BE handler; this collapses
 * the second click into a no-op for 60s after the first. The 24h
 * per-property cooldown (see `channex-full-sync-24h-guard.md`) is a
 * separate concern, enforced inside `runSync` against the BE log.
 */
const fullSyncStartedAtByUser: Map<string, number> = new Map();
const FULLSYNC_LOCK_MS = 60000;
export const isFullSyncLockedFor = (userId: string): boolean => {
    throw new Error("public-skeleton: not implemented");
};
const acquireFullSyncLock = (userId: string): boolean => {
    throw new Error("public-skeleton: not implemented");
};
export const releaseFullSyncLock = (userId: string): void => {
    throw new Error("public-skeleton: not implemented");
};
/**
 * Discriminated result for a single click on "Full Sync".
 *
 * - `started` — the BE accepted the call and `enqueued > 0`.
 * - `cooldown` — the property was synced within the last 24h. The
 *   hook skipped the BE call and surfaces the wait time so the
 *   consumer can render a "synced X minutes ago, wait Yh Zm" toast.
 * - `throttled` — the per-user 60s click-burst lock was active.
 * - `no-property` — no property selected (the in-page picker is
 *   set to "All" or empty). The manual button requires a specific
 *   property because the rates page is single-property mode.
 * - `no-user` — no authenticated user (unreachable in practice).
 * - `skipped` — the BE returned `enqueued === 0` (gate closed, no
 *   live channel, etc.). The cooldown is NOT applied in this case.
 */
export type RunSyncResult = {
    kind: 'started';
    title: string;
    enqueued: number;
} | {
    kind: 'cooldown';
    lastFullSyncAt: number;
    retryAfterMs: number;
} | {
    kind: 'throttled';
    retryAfterMs: number;
} | {
    kind: 'no-property';
} | {
    kind: 'no-user';
} | {
    kind: 'skipped';
    reason: string;
};
export function useChannexFullSync(property: {
    channexPropertyId: string;
    title: string;
} | null) {
    throw new Error("public-skeleton: not implemented");
}

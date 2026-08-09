'use client';
import { useCallback, useMemo, useRef, useState } from 'react';
/**
 * Per-property, per-ISO-date set of outbox rows the operator just enqueued
 * but Channex hasn't ack'd back to the calendar yet. Drives the Honey
 * Gold "queued" tint on `RateCell` so the operator sees that an update is
 * in flight without having to wait for the ARI re-fetch to land.
 *
 * Source of truth: LOCAL. The BE outbox ledger is the canonical record,
 * but polling it per cell would burn rate-limit tokens. Instead we track
 * the dates the operator just saved client-side and clear them when the
 * next successful `fetchAriForRange` returns (the BE outbox worker emits
 * `removed` events on `channex/ari` when rows transition to `sent`, but
 * those fire regardless of whether the user can see the affected cell —
 * a per-cell BE query is wasted bandwidth for a UI affordance).
 *
 * Lifetime of an entry: from `markQueued(...)` call until either:
 *  1. `clearForProperty(...)` runs after the next successful ARI fetch
 *     covering those dates (the normal happy path),
 *  2. the property is removed from view, or
 *  3. a safety TTL (default 90s) elapses without an ARI refresh — the
 *     entry auto-expires so a permanently-stalled write doesn't paint
 *     a "queued" tint forever.
 *
 * Container-local per CLAUDE.md §"Container-local vs global code" — only
 * the rates calendar uses this. Promote to `src/hooks/` if a second
 * container needs it.
 */
export interface UseQueuedRatesReturn {
    /**
     * `channexPropertyId` → set of ISO dates (`YYYY-MM-DD`) that have at
     * least one outbox row in flight. Dates are stored as the BE sees them
     * (UTC-anchored). The calendar's `toIsoDate()` already produces the
     * same shape so consumers can `set.has(cellDate)` directly.
     */
    queuedByProperty: Map<string, Set<string>>;
    /**
     * Add the given dates to the queued set for one property. No-op when
     * the channex property id is empty. Re-marking the same date is fine
     * (idempotent — `Set.add` returns the set unchanged).
     */
    markQueued: (channexPropertyId: string, isoDates: string[]) => void;
    /**
     * Drop every queued entry for one property. Call after a successful
     * `fetchAriForRange` for that property — the fresh ARI rows reflect
     * whatever Channex actually has, so any "queued" tint we painted is
     * either confirmed (and the ARI value already updated) or stuck
     * (and the operator wants to see "stale data" rather than a
     * misleading "queued" overlay).
     */
    clearForProperty: (channexPropertyId: string) => void;
}
const DEFAULT_TTL_MS = 90000;
export function useQueuedRates(opts: {
    ttlMs?: number;
} = {}): UseQueuedRatesReturn {
    throw new Error("public-skeleton: not implemented");
}

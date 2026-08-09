'use client';
import { addDays, startOfDay } from 'date-fns';
import { useCallback, useMemo, useState } from 'react';
import { DEFAULT_BULK_FORM_VALUES, DEFAULT_BULK_PER_PROPERTY_VALUES, type BulkUpdateFormValues, type BulkUpdateTarget } from './types';
import type { Property } from '@/api/properties/types';
interface BulkUpdateState {
    target: BulkUpdateTarget | null;
    /** Linked properties that survived the `channexPropertyId` filter at open time — every id in `target.propertyIds` resolves here. */
    properties: Property[];
    initialValues: BulkUpdateFormValues;
}
interface UseBulkUpdateArgs {
    /**
     * Optional callback to seed the bulk drawer's per-property
     * `stopSell` toggle from the actual cell state for the start day
     * of the range. Mirrors `useRateEdit.ts:isClosedSeed` so the
     * toggle UI shows the real on-Channex state instead of the
     * default `false`.
     *
     * Why this exists: the bulk drawer's submit maps `stopSell` to
     * `availability: 0|1` and relies on the BE `applyDedupe` to skip
     * no-op writes against `channex_ari_last_sent`. When the toggle
     * defaults to `false` regardless of the actual cell state,
     * opening the drawer on already-closed dates shows OFF, and a
     * naive "toggle ON to be safe" click sends `availability: 0`
     * which matches last_sent → dedupe fires → "no changes to push"
     * toast. For 1-date selections the dedupe key matches a per-day
     * entry directly; for 2+ date selections the range key doesn't
     * match per-day entries so dedupe passes — which matches the
     * operator's "rarely but happens" report.
     *
     * Return `undefined` to fall back to the default (open) — for
     * callers that don't have cell data wired in yet.
     */
    seedStopSellForProperty?: (propertyId: string, startDayMs: number) => boolean | undefined;
}
interface UseBulkUpdateReturn {
    state: BulkUpdateState;
    /**
     * Open the drawer for a batch of properties. Filters down to the
     * linked subset (those with `channexPropertyId`) — unlinked rows are
     * silently dropped because the ARI write surface requires a Channex
     * link. The check guards the hook caller too: an all-unlinked input
     * is a no-op so the drawer never opens empty.
     *
     * Seeds the date range to `[today, today + 7 days]` (inclusive) so
     * the operator gets a usable default range without re-typing dates.
     * Form values otherwise reset to `DEFAULT_BULK_FORM_VALUES`.
     */
    openForProperties: (properties: Property[]) => void;
    close: () => void;
}
/**
 * Hook owning the bulk-update drawer's open/close state and the seed form
 * values. Mirrors `useRateEdit` — one consumer (`BookingsRatesUI`), so per
 * the container-vs-global rule it stays inside the rates container rather
 * than promoting to `src/hooks/`.
 *
 * The return value is wrapped in `useMemo` so consumers can pass
 * `openForProperties`/`close` to memoized children without their identity
 * churning every render — that was the trigger for unnecessary
 * `BulkUpdateDrawer` re-renders in an earlier draft.
 *
 * `openForProperties` no-ops when every input row lacks `channexPropertyId`,
 * so the parent can safely call it on the entire properties array without
 * first filtering.
 */
export function useBulkUpdate({ seedStopSellForProperty }: UseBulkUpdateArgs = {}): UseBulkUpdateReturn {
    throw new Error("public-skeleton: not implemented");
}

'use client';
import { useCallback, useMemo, useState } from 'react';
import { DEFAULT_RATE_FORM_VALUES, type RateCellCurrentRestrictions, type RateCellFormValues, type RateCellTarget } from './types';
import type { Property } from '@/api/properties/types';
interface UseRateEditArgs {
    /** All properties visible to the current view — used to resolve `target.propertyId` → `Property`. */
    properties: Property[];
}
interface RateEditState {
    target: RateCellTarget | null;
    property: Property | null;
    initialValues: RateCellFormValues;
    /** True while the hook is seeding `initialValues` (currently always synchronous, but kept async-shaped for future fetches). */
    loading: boolean;
}
interface UseRateEditReturn {
    state: RateEditState;
    /**
     * Open the modal for a single day. The "Block bookings" toggle is
     * seeded ON when `currentAvailability === 0`. The form's underlying
     * `stopSell` boolean is a private form-state name — what the operator
     * actually toggles is "availability": on submit the form writes
     * `availability: stopSell ? 0 : 1`. The legacy `stop_sell` field on
     * Channex is no longer read or written.
     *
     * `currentRestrictions` carries the prior values for min/max stay +
     * closedTo-arrival/departure so the form opens pre-filled — without
     * this, a Save round-trip silently wipes existing restrictions because
     * the form only submits fields the operator touched.
     */
    openCell: (propertyId: string, dateMs: number, currentRate?: number, currentAvailability?: number, currentRestrictions?: RateCellCurrentRestrictions) => void;
    openRange: (propertyId: string, dateFromMs: number, dateToMs: number, seedRate?: number, seedAvailability?: number, seedRestrictions?: RateCellCurrentRestrictions) => void;
    close: () => void;
}
/** True when the cell has zero inventory on the channel. */
const isClosedSeed = (availability: number | undefined): boolean => availability === 0;
/**
 * Translate a number|undefined restrictions value to a string for the
 * form's text inputs. `undefined` → `""` so empty fields render blank;
 * finite numbers stringify via String(); NaN also becomes "".
 */
const numToStr = (n: number | undefined): string => (typeof n === 'number' && Number.isFinite(n) ? String(n) : '');
/**
 * Hook owning the rate-edit modal's open/close state and the seed values
 * for the form. Lives next to `RateCellModal` because it has exactly one
 * consumer (the `BookingsRatesUI` parent) — per the container-vs-global
 * rule, we don't promote to `src/hooks/` until a second container imports it.
 *
 * The `properties` lookup is local to the hook — no global store, no
 * context. The owning component passes the same `properties[]` it already
 * has in scope, so we don't introduce a parallel data source.
 *
 * The return value is wrapped in `useMemo` so consumers can pass
 * `openCell`/`openRange`/`close` to memoized children without their
 * identity churning every render — that was the trigger for unnecessary
 * `CalendarRow` re-renders.
 */
export function useRateEdit({ properties }: UseRateEditArgs): UseRateEditReturn {
    throw new Error("public-skeleton: not implemented");
}

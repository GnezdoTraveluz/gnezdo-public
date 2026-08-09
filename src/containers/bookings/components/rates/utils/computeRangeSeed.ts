import { startOfDay } from 'date-fns';
import type { ChannexAriCurrent } from '@/api/channex/types';
const toIso = (epochMs: number): string => {
    throw new Error("public-skeleton: not implemented");
};
/**
 * Compute the rate + availability seeds for opening a multi-day rate-edit
 * modal on a property.
 *
 * - When every cell in [startMs, endMs] shares the same `rate`, returns
 *   that rate so the modal opens pre-filled — the operator can re-open
 *   the modal "just to flip availability" without re-entering the price.
 * - When rates differ across the range, returns `seedRate: undefined` —
 *   the operator is forced to type a new value (the alternative would
 *   silently overwrite every cell with the start day's value, a known
 *   range-edit regression in the original useRateEdit.ts:118 design).
 * - Same logic applies to `seedAvailability` via the `availability === 0`
 *   closed-test. Empty / undefined cells are skipped.
 */
export const computeRangeSeed = (propertyRows: Map<string, ChannexAriCurrent['rows'][number]> | undefined, startMs: number, endMs: number): {
    seedRate?: number;
    seedAvailability?: number;
} => {
    throw new Error("public-skeleton: not implemented");
};

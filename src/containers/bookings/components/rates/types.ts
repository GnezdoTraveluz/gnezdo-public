import type { ChannexAriCurrent } from '@/api/channex/types';

/**
 * Flat per-day ARI row keyed by `propertyId → dateISO → row`. The page-level
 * SSR fetch collapses `ChannexAriCurrent.rows` for every property in the
 * current scope into this nested Map so cell rendering becomes an O(1)
 * lookup per (propertyId, dateISO) pair.
 *
 * Outer key is the **local** property `_id` (matches the row id used by the
 * calendar); inner key is `YYYY-MM-DD` to match `ChannexAriCurrent.rows[].date`.
 */
export type AriByProperty = Map<string, Map<string, ChannexAriCurrent['rows'][number]>>;

/**
 * Wire-shape restrictions taken straight from a `ChannexAriCurrent` row.
 * Distinct from `RateCellFormValues` because the read side carries
 * numbers/booleans while the form carries strings (number `<input>`).
 *
 * Kept in `types.ts` so the calendar → modal plumbing has a single named
 * contract rather than five ad-hoc inline shapes.
 */
export interface RateCellCurrentRestrictions {
    minStay?: number;
    maxStay?: number;
    closedToArrival?: boolean;
    closedToDeparture?: boolean;
}

/**
 * Target passed to the edit modal when the user clicks a cell or finishes
 * a drag-select. Dates are inclusive epoch-ms — `dateFrom === dateTo` is a
 * single-day edit; otherwise the operator chose a range by dragging.
 *
 * `availability` carries the Channex inventory-level signal so the modal
 * can seed the "Block bookings" toggle from it. `currentRestrictions`
 * carries the prior values for min/max stay + closedTo-arrival/departure
 * — without these the form opens blank and a Save round-trip wipes
 * existing restrictions (silently, since the form only sends fields the
 * operator touched).
 */
export interface RateCellTarget {
    propertyId: string;
    /** Inclusive start, epoch ms. */
    dateFrom: number;
    /** Inclusive end, epoch ms. */
    dateTo: number;
    /** Inventory count for the source cell (or the start day of a range). */
    availability?: number;
    /** Wire-shape restrictions from the source row. */
    currentRestrictions?: RateCellCurrentRestrictions;
}

/**
 * Form values held inside the rate-edit modal. Strings — not numbers —
 * because `<Input type="number">` produces string values and parsing at
 * submit keeps the user-visible intermediate state intact (empty → "" not
 * NaN). Restriction flags are booleans; min/max stay are optional strings.
 *
 * Note: `availability` is deliberately NOT a form field — the modal
 * exposes a single "Block bookings" toggle (`stopSell`) which maps
 * coherently to both backend signals at submit time. Adding an explicit
 * availability field would force operators to think about the BE split
 * that the FE is hiding on purpose.
 */
export interface RateCellFormValues {
    rate: string;
    stopSell: boolean;
    minStay: string;
    maxStay: string;
    closedToArrival: boolean;
    closedToDeparture: boolean;
}

/** Empty/default form state — used to reset the modal on close and as the seed for `openCell`/`openRange`. */
export const DEFAULT_RATE_FORM_VALUES: RateCellFormValues = {
    rate: '',
    stopSell: false,
    minStay: '',
    maxStay: '',
    closedToArrival: false,
    closedToDeparture: false
};

/**
 * Currency display helpers shared between the modal and the calendar cells.
 * Kept as an interface (not just inline state) so the calendar row can
 * memoise by reference and avoid re-formatting unchanged rates on every
 * render.
 */
export interface RateCellDisplay {
    formattedRate: string;
    currency: string;
    isStopSell: boolean;
}

/**
 * Target passed to the bulk-update drawer. The drawer renders a checkbox
 * per property — `propertyIds` is the FULL list of linked properties
 * passed at open time, the operator picks which subset to apply to.
 * Hidden properties (no `channexPropertyId`) are filtered by the hook
 * before reaching the drawer, so every id here corresponds to a row
 * whose RT/RP the drawer can resolve.
 */
export interface BulkUpdateTarget {
    propertyIds: string[];
}

/**
 * Per-property form values inside the bulk-update drawer. Each property
 * gets its own rate + restriction fields so an operator can apply
 * different pricing/restrictions to each property in a single submit.
 *
 * Mirrors `RateCellFormValues` 1:1 (same shape as the single-cell modal)
 * so the bulk and single-cell paths feel identical. Two differences vs
 * `RateCellFormValues`:
 *   - `rate` may be left blank — the operator might want to push only
 *     restrictions (no rate change) for a property. Submit skips empty
 *     rate fields; the BE outbox receives `undefined` for `rate` and
 *     `applyDedupe` filters it from the row.
 *   - `availability` is NOT a field here — the property is a whole-
 *     apartment rental, so availability is implicitly `1` (open) and
 *     `0` (closed via `stopSell`). The cell modal maps the toggle the
 *     same way at submit.
 */
export interface BulkUpdatePerPropertyValues {
    rate: string;
    minStay: string;
    maxStay: string;
    stopSell: boolean;
    closedToArrival: boolean;
    closedToDeparture: boolean;
    /** Optional per-property override for the drawer-wide start. `null`
     *  means "fall back to the drawer's `initialValues.dateFrom`" so the
     *  common case (all properties share the same range) still feels
     *  one-click. */
    dateFrom: number | null;
    /** Optional per-property override for the drawer-wide end. */
    dateTo: number | null;
}

/** Empty per-property state — used to seed `valuesByPropertyId` for every
 *  property at open time and to reset on close. */
export const DEFAULT_BULK_PER_PROPERTY_VALUES: BulkUpdatePerPropertyValues = {
    rate: '',
    minStay: '',
    maxStay: '',
    stopSell: false,
    closedToArrival: false,
    closedToDeparture: false,
    dateFrom: null,
    dateTo: null
};

/**
 * Form values held inside the bulk-update drawer. Strings (not numbers)
 * mirror `RateCellFormValues` so `<Input type="number">` intermediate
 * state stays human-readable (empty → `''` rather than NaN). Restriction
 * flags are booleans.
 *
 *   - `dateFrom` / `dateTo` are shared across all properties (one range
 *     applies to every selected property).
 *   - `valuesByPropertyId` carries one `BulkUpdatePerPropertyValues` per
 *     selected property. Missing keys = that property hasn't been
 *     touched yet; the drawer renders defaults for every key on mount.
 */
export interface BulkUpdateFormValues {
    dateFrom: number | null;
    dateTo: number | null;
    valuesByPropertyId: Record<string, BulkUpdatePerPropertyValues>;
}

/** Empty/default form state — used to reset the drawer on close and as the seed for `openForProperties`. */
export const DEFAULT_BULK_FORM_VALUES: BulkUpdateFormValues = {
    dateFrom: null,
    dateTo: null,
    valuesByPropertyId: {}
};

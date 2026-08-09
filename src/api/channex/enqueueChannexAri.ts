'use server';
/**
 * Enqueue an ARI update batch — server-side wrapper around the
 * `ChannexService.ariEnqueue` custom method (see `channex.class.ts`).
 *
 * Routes through the Feathers REST client: `POST /channex/ari` with
 * `X-Service-Method: ariEnqueue` header. The upstream method takes
 * `{ values: AriValue[], flush?: boolean }` where each `AriValue` has
 * `propertyId` / `ratePlanId` (NOT `channexPropertyId` / `channexRatePlanId`).
 * The shape is translated here so the call site can use the
 * `channexPropertyId` / `channexRatePlanId` naming the rest of the
 * channel-manager UI uses for consistency.
 *
 * The data arg is `Record<string, unknown>` on the Feathers service type
 * because `ariEnqueue`'s declared TS shape is loose (it accepts whatever
 * the caller passes); the translation is the caller's responsibility.
 *
 * Called from the channex UI (rates page bulk drawer, cell modal).
 * Returned raw — the upstream method's response shape is echoed unchanged.
 */
import { createFeathersServerClient } from '@/services/feathersServer';
/**
 * One row in an ARI enqueue batch — `dateFrom`/`dateTo` are inclusive
 * `YYYY-MM-DD` strings, single-day updates just pass the same value for
 * both. Every field beyond the date range is optional; the backend's
 * `ariEnqueue` only applies the keys that are present.
 *
 * Restriction fields (`stopSell`, `minStay*`, `maxStay`, `closed*`) are
 * forwarded verbatim — the backend translates them to Channex
 * `/restrictions` semantics. The frontend never calls `/restrictions`
 * directly: every write goes through the `channex/ari` outbox
 * (CHANNEX_RULES.md §4 + §8).
 */
export interface AriEnqueueRow {
    /** Per-row Channex property UUID override. When set, this row is enqueued
     *  against `row.channexPropertyId` instead of the request-level
     *  `channexPropertyId` — used by the bulk-update drawer where a single
     *  submit must hit N properties. Single-property callers leave this
     *  unset and fall back to the request-level field. Backwards-compatible. */
    channexPropertyId?: string;
    channexRatePlanId?: string;
    channexRoomTypeId?: string;
    dateFrom: string;
    dateTo: string;
    availability?: number;
    rate?: number;
    stopSell?: boolean;
    /** Per-night minimum-stay (arrival night). `number` sets the
     *  restriction; `null` is the explicit CLEAR marker — sends
     *  `min_stay_arrival: 1` to Channex (the documented minimum,
     *  i.e. "no minimum"); `undefined` (field omitted) means "don't
     *  touch". Without the `null` marker, an empty form input is
     *  indistinguishable from "don't touch" and Channex keeps the
     *  prior value (audit Gap 3-B). */
    minStayArrival?: number | null;
    /** Per-night minimum-stay (through night). Same clear semantics
     *  as `minStayArrival`. */
    minStayThrough?: number | null;
    /** Per-night maximum-stay. `null` clears to the documented
     *  no-maximum value (365). `undefined` means "don't touch". */
    maxStay?: number | null;
    closedToArrival?: boolean;
    closedToDeparture?: boolean;
    /** ISO 4217 currency code for the `rate` field (e.g. `'USD'`, `'UZS'`).
     *  Forwarded to the BE so `enqueueAri` applies the per-currency
     *  minor-units conversion (cents for USD, tiyin for UZS) at insert
     *  time. Optional — older callers that pre-date the field still
     *  work; the BE falls back to 100 in that case. */
    currency?: string;
}
export interface AriEnqueueRequest {
    channexPropertyId: string;
    rows: AriEnqueueRow[];
    /** Request-level currency applied to every row that omits its own
     *  `currency` field. Single-property callers set this once; bulk
     *  callers can override per row. */
    currency?: string;
}
/**
 * Response shape from `channex/ari` `ariEnqueue` (`channex.class.ts`).
 *
 * Returned for BOTH `flush: false` and `flush: true` paths. The modal
 * branches on `enqueued` for happy-path messaging, and on `parked` /
 * `failedEntries` for surfaces where the row was enqueued but the
 * API call didn't land cleanly on Channex:
 *
 * - `enqueued > 0 && parked === 0` → success toast + refetch + close.
 * - `enqueued > 0 && parked > 0`  → warning toast ("Saved with N rows
 *   flagged for review") + refetch + close. The parked rows stay in
 *   the outbox with a `lastError` for the operator to inspect on
 *   `/channex` → Tasks; they don't block the next save.
 * - `enqueued === 0 && zeroReason === 'dedupe'` → info toast (the value
 *   was already at the requested value on Channex; nothing to push).
 * - `enqueued === 0 && zeroReason === 'past_dates' | 'no_fields'` →
 *   error toast that names the reason.
 * - `failedEntries.length > 0` → warning toast (some rows were rate-
 *   limited or rejected; operator should retry with Full Sync).
 *
 * `taskIds` are the upstream Channex task IDs from successful posts
 * (only populated on `flush: true`); `failedEntries` capture the rows
 * that did NOT make it to Channex in a flush pass.
 *
 * Counters populated only on the `flush: false` path (the rate-cell
 * modal uses this path): `posted` (rows attempted), `sent` (rows
 * Chenex accepted with no warnings), `parked` (rows that returned
 * `meta.warnings[]` or hit `MAX_ATTEMPTS`), `retried` (rows
 * scheduled for backoff). Modal surfaces `parked > 0` as a warning
 * even when `enqueued > 0` so the operator notices.
 */
export interface ChannexAriEnqueueResult {
    enqueued: number;
    zeroReason?: 'past_dates' | 'dedupe' | 'no_fields';
    taskIds?: string[];
    failedEntries?: Array<{
        ratePlanId: string;
        dateFrom: string;
        dateTo: string;
        reason: 'rate_limited' | 'channex_error';
        error?: string;
    }>;
    /** Rows the synchronous tick POSTed to Channex (`flush: false` only). */
    sent?: number;
    /** Rows Chenex accepted with `meta.warnings[]` or hit `MAX_ATTEMPTS` —
     *  these stay in `channex_ari_outbox` with `status: 'parked'` and a
     *  `lastError` field the operator can review on `/channex` → Tasks. */
    parked?: number;
    /** Rows scheduled for exponential backoff (transient 5xx / 429). */
    retried?: number;
    /** Total rows the tick attempted (sum of sent + parked + retried +
     *  deferred-on-rate-limit). */
    posted?: number;
}
/** Map a frontend row to the backend's `AriValue` shape. `fallbackChannexPropertyId`
 *  is the request-level `channexPropertyId`; rows may override it via
 *  `row.channexPropertyId` (bulk-update drawer), otherwise we fall back to the
 *  request-level id (RateCellModal — keeps the single-row path unchanged).
 *
 * `fallbackCurrency` applies the request-level currency to every row that
 *  omits its own `currency` — single-property callers set it once on
 *  the request, bulk callers can override per row. */
const toAriValue = (fallbackChannexPropertyId: string, fallbackCurrency: string | undefined, row: AriEnqueueRow): Record<string, unknown> => {
    throw new Error("public-skeleton: not implemented");
};
export const enqueueChannexAri = async (body: AriEnqueueRequest): Promise<ChannexAriEnqueueResult> => {
    throw new Error("public-skeleton: not implemented");
};

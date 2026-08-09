/**
 * Single source of truth for a per-day ARI row's UI state.
 *
 * The PMS exposes ONE closure signal to operators: `availability === 0`
 * means "no rooms available — block new bookings"; anything else is
 * "open". The historical split between `stop_sell` (rate-plan restriction)
 * and `availability` (inventory-level) conflated two near-identical ideas
 * and produced duplicate badges. We collapse to availability-only — the
 * form's "Block bookings" toggle writes `availability: 0` when ON and
 * `availability: 1` when OFF.
 *
 * Note: Channex still carries both fields on the wire. The form NEVER
 * writes `stop_sell` (so we don't clobber operator-set inventory), and
 * the read path ignores it. Legacy `stop_sell: true` cells whose
 * availability remains non-zero will render as `open` here — that's the
 * deliberate simplification. Operators who need a hard block
 * (`stop_sell` exactly) can use the inventory-management UI directly.
 *
 * Container-local per CLAUDE.md §"Container-local vs global code" —
 * single consumer (the rates & availability calendar). Promote to
 * `src/hooks/` only when a second container imports it.
 */
import type { ChannexAriCurrent } from '@/api/channex/types';
/** Binary kind — closed vs open. The rate / weekend / today tint stack
 *  is layered on top by the calendar; the kind is just the closure decision. */
export type CellStateKind = 'open' | 'closed';
/** Flat, immutable view of an ARI row's UI-relevant signals. */
export interface DerivedCellState {
    kind: CellStateKind;
    rate: number | undefined;
    availability: number | undefined;
    /**
     * True when the cell carries any operator-meaningful signal — a rate,
     * or an explicit availability=0. Drives the weekday/weekend tint
     * branch in `CalendarRow` so a "no-data" weekend still renders the
     * muted dash, but a closed weekend always paints the Brick regardless
     * of rate presence.
     */
    hasData: boolean;
}
/**
 * Reduce a raw ARI row to its binary UI state.
 *
 * @param ari  one row from `ChannexAriCurrent.rows` — typically looked up
 *             by ISO date from the per-property map the parent builds.
 *             `undefined` (row missing entirely) is treated identically
 *             to an empty row.
 */
export function deriveCellState(ari: ChannexAriCurrent['rows'][number] | undefined): DerivedCellState {
    throw new Error("public-skeleton: not implemented");
}

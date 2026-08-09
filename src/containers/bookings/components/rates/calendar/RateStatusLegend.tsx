'use client';
import { useTranslations } from 'next-intl';
/**
 * Four-tile status key for the rates/availability toolbar — matches the
 * actual cell tints painted by `CalendarRow.tsx` so operators can decode
 * the grid at a glance:
 *
 *   - Open + rate set — Paper White tile with the rate value (the most
 *     common state — operator sees a number).
 *   - Open + no data — muted tile with the "—" placeholder (weekend or
 *     no ARI pushed yet; closed-to-arrival still allows the click).
 *   - Closed — Brick tile with diagonal stripe (availability=0 OR
 *     stop_sell; collapsed to one state since the operator action is the
 *     same — unblock + republish).
 *   - Queued — Honey Gold tile with the "Q" badge top-right; sits
 *     orthogonally on top of any of the above. Drives the operator's
 *     understanding that the displayed value is stale-but-in-flight —
 *     the outbox accepted the write, Channex hasn't ack'd yet.
 *
 * The original two-item legend had:
 *   - "Open" dot in Forest Floor (`#2B3A2B`) — color never painted on
 *     any cell. Wrong swatch.
 *   - "Closed" entry commented out — operator couldn't decode the
 *     stripe pattern at all.
 *
 * Tile shape (`h-4 w-6 rounded`) replaces the dot so the diagonal stripe
 * is visible on the closed state and the Honey Gold tint + badge are
 * visible on the queued tile. Border + bg tokens match the cell exactly
 * so the legend reads as "this is what those cells look like".
 */
export function RateStatusLegend() {
    throw new Error("public-skeleton: not implemented");
}

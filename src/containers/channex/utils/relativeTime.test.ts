import { describe, expect, it, vi } from 'vitest';
import { relativeTime } from './relativeTime';
/**
 * Pins the epoch-ms contract for `relativeTime` after the Channex
 * sync-state / channel-mappings cutover.
 *
 *   1. Input is `number | null | undefined` only. Strings are no
 *      longer accepted — a stray ISO or numeric string would mask a
 *      BE / serializer regression, so the formatter now returns `—`
 *      for anything that isn't a number. (The previous ISO-tolerance
 *      funneled through `Number(iso)` and silently produced the right
 *      bucket; that hid the mixed-shape bug we're closing.)
 *   2. `null` / `undefined` / `NaN` / `Infinity` all render as `—`
 *      so the table never shows "NaN days ago" or "Infinity min ago".
 *   3. Bucket boundaries:
 *        delta < 60s       → 'just_now'
 *        60s ≤ delta < 1h  → 'min_ago' ({m})
 *        1h ≤ delta < 24h  → 'h_ago' ({h})
 *        delta ≥ 24h       → 'd_ago' ({d})
 *   4. Future-dated timestamps (clock skew) bucket as 'just_now' —
 *      no negative `d_ago` rendering.
 *
 * Translator is a minimal stub — `relativeTime` only needs the
 * call-with-options overload to interpolate the bucket label.
 */
const t = (key: string, opts?: Record<string, string | number>): string => {
    throw new Error("public-skeleton: not implemented");
};
describe('relativeTime — epoch-ms cutover', () => {
    throw new Error("public-skeleton: not implemented");
});
describe('relativeTime — boundary correctness via vi.useFakeTimers', () => {
    throw new Error("public-skeleton: not implemented");
});

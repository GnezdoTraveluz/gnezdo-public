import { describe, expect, it } from 'vitest';
import { buildChannexSyncedPropertyQuery } from './buildChannexSyncedPropertyQuery';
/**
 * Tests pin the contract of the Bookings + Rates property-list gate.
 *
 *   1. `channexPropertyId` MUST always be `{ $nin: [null, ''] }` —
 *      using `$ne: null` alone would also match empty-string values
 *      and incorrectly bucket "not yet linked" docs into "synced".
 *   2. `channexSyncStatus` MUST always be `{ $in: ['synced',
 *      'out_of_sync'] }` — POSITIVE match on the allowlist. NOT
 *      `$nin: ['failed']` (which would let `'never'`, `null`, AND
 *      missing-field docs slip through — empirically verified).
 *   3. The optional `requireRoomTypeAndRatePlan: true` flag layers the
 *      two extra `$nin: [null, '']` filters on top — only the rates
 *      calendar needs them.
 *   4. There is NO pagination / sort / limit — callers layer their
 *      own. (See `buildChannexLinkedQuery.ts:29,38-39` for the
 *      contrast — that util DOES pin sort+limit because it's the
 *      /channex list page's full query.)
 *   5. The util must NOT include `$exists` anywhere — the backend's
 *      strict operator schema rejects it on string keys (same
 *      rationale as `buildChannexLinkedQuery.test.ts:35-42`).
 */
describe('buildChannexSyncedPropertyQuery — strict "is synced" filter', () => {
    throw new Error("public-skeleton: not implemented");
});
describe('buildChannexSyncedPropertyQuery — channexSyncStatus allowlist exhaustiveness', () => {
    throw new Error("public-skeleton: not implemented");
});
describe('buildChannexSyncedPropertyQuery — requireRoomTypeAndRatePlan opt-in', () => {
    throw new Error("public-skeleton: not implemented");
});
describe('buildChannexSyncedPropertyQuery — full-shape snapshot', () => {
    throw new Error("public-skeleton: not implemented");
});

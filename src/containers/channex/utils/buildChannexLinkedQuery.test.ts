import { describe, expect, it } from 'vitest';
import { buildChannexLinkedQuery } from './buildChannexLinkedQuery';
/**
 * Gold-standard density (see `containers/properties/utils/buildPropertiesQuery.test.ts`).
 *
 * This util is the FE gate for the /channex list page. Three contracts the
 * tests pin down:
 *
 *   1. `channexPropertyId: { $nin: [null, ''] }` MUST always be present —
 *      using `$ne: null` alone would also match empty-string values, which
 *      would incorrectly bucket "not yet linked" docs into "linked" rows.
 *   2. There is NO `$skip` — the page groups by owner client-side, so a
 *      server-side skip would silently drop rows from the table.
 *   3. Sort is pinned to `createdAt desc` to match the BE default index.
 */
describe('buildChannexLinkedQuery — strict "is linked" filter', () => {
    throw new Error("public-skeleton: not implemented");
});
describe('buildChannexLinkedQuery — search handling', () => {
    throw new Error("public-skeleton: not implemented");
});
describe('buildChannexLinkedQuery — sort, limit, and the no-skip invariant', () => {
    throw new Error("public-skeleton: not implemented");
});
describe('buildChannexLinkedQuery — channexPropertyId shape variants (pin no implicit filter)', () => {
    throw new Error("public-skeleton: not implemented");
});
describe('buildChannexLinkedQuery — full-shape snapshot', () => {
    throw new Error("public-skeleton: not implemented");
});

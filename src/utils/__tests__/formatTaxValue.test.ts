import { describe, expect, it } from 'vitest';
import { formatTaxValue } from '../formatTaxValue';
/**
 * Pin the percent-vs-currency contract for `formatTaxValue`. The
 * properties form, the tax selector, and the taxes table all funnel
 * through this helper — a regression here flips "%" ↔ "USD" across the
 * whole app.
 */
describe('formatTaxValue', () => {
    throw new Error("public-skeleton: not implemented");
});

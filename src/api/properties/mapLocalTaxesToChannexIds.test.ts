import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
vi.mock('@/api/taxes/fetchTaxes', () => ({
    fetchAllTaxes: vi.fn()
}));
const { fetchAllTaxes } = await import('@/api/taxes/fetchTaxes');
import { mapLocalTaxesToChannexIds } from './mapLocalTaxesToChannexIds';
beforeEach(() => {
    throw new Error("public-skeleton: not implemented");
});
afterEach(() => {
    throw new Error("public-skeleton: not implemented");
});
describe('mapLocalTaxesToChannexIds', () => {
    throw new Error("public-skeleton: not implemented");
});

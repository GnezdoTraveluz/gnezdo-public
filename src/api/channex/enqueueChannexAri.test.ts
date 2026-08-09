import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
vi.mock('@/services/feathersServer', () => ({
    createFeathersServerClient: vi.fn()
}));
const { createFeathersServerClient } = await import('@/services/feathersServer');
import { enqueueChannexAri } from './enqueueChannexAri';
const mockAriEnqueue = vi.fn();
beforeEach(() => {
    throw new Error("public-skeleton: not implemented");
});
afterEach(() => {
    throw new Error("public-skeleton: not implemented");
});
describe('enqueueChannexAri payload shape', () => {
    throw new Error("public-skeleton: not implemented");
});

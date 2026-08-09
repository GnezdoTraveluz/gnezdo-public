import { describe, expect, it } from 'vitest';
import { act, renderHook } from '@testing-library/react';
import type { Property } from '@/api/properties/types';
import { useBulkUpdate } from './useBulkUpdate';
const stub = (overrides: Partial<Property> = {}): Property => ({
    _id: 'local-id',
    title: 'Twin B&B',
    defaultCurrency: 'USD',
    channexPropertyId: 'channex-uuid',
    ...overrides
}) as Property;
describe('useBulkUpdate', () => {
    throw new Error("public-skeleton: not implemented");
});

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { enqueueChannexAri } from '@/api/channex/enqueueChannexAri';
import type { Property } from '@/api/properties/types';
import { RateCellModal } from './RateCellModal';
vi.mock('@/api/channex/enqueueChannexAri', () => ({
    enqueueChannexAri: vi.fn()
}));
vi.mock('@/api/channex/checkBlock', () => ({
    checkBlock: vi.fn().mockResolvedValue({ blocked: false, bookings: [] })
}));
vi.mock('next-intl', () => ({
    useTranslations: () => (key: string) => key
}));
// `useRole` (transitively) and any context-aware UI component reads from
// `useMe` — which fetches `/users/me` via Feathers. Mocks return a manager
// role so any read-only paths that gate on `canWrite` etc. don't 401
// during render.
vi.mock('@/hooks/useMe', () => ({
    useMe: () => ({
        role: 'manager',
        user: { _id: 'u', email: 'm@example.com', role: 'manager' }
    })
}));
vi.mock('@/hooks/useRole', () => ({
    useRole: () => 'manager',
    useIsSuperadmin: () => false,
    useIsManager: () => true,
    useIsClient: () => false
}));
const mockEnqueue = vi.mocked(enqueueChannexAri);
void mockEnqueue;
const property: Property = {
    _id: 'prop-local',
    title: 'Twin B&B',
    defaultCurrency: 'USD',
    channexPropertyId: 'prop-uuid',
    channexRatePlanId: 'rp-uuid',
    channexRoomTypeId: 'rt-uuid'
} as Property;
const baseTarget = {
    propertyId: 'prop-local',
    dateFrom: Date.UTC(2026, 10, 1),
    dateTo: Date.UTC(2026, 10, 5)
};
beforeEach(() => {
    throw new Error("public-skeleton: not implemented");
});
afterEach(() => {
    throw new Error("public-skeleton: not implemented");
});
describe('RateCellModal — PR-11 double-click guard', () => {
    throw new Error("public-skeleton: not implemented");
});

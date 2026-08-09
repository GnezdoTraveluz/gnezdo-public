import { describe, expect, it } from 'vitest';
import { UNKNOWN_OWNER_ID, joinUsersWithChannex } from './joinUsersWithChannex';
import type { Property } from '@/api/properties/types';
const baseProperty = (overrides: Partial<Property>): Property => ({
    _id: 'p1',
    title: 'Seaside Villa',
    ownerId: 'u1',
    city: 'Dubai',
    channexPropertyId: 'uuid-x',
    defaultCurrency: 'USD',
    type: 'apartment',
    email: 'test@test.com',
    phone: '+123',
    website: 'https://test.com',
    country: 'UAE',
    timezone: 'Asia/Dubai',
    postalCode: '12345',
    region: 'Dubai',
    address: '123 Main St',
    latitude: 25.2048,
    longitude: 55.2708,
    createdBy: 'u1',
    createdAt: 0,
    updatedAt: 0,
    status: 'active',
    moderationStatus: 'approved',
    contentSettings: { description: '', facilities: [], importantInfo: '', imageIds: [] },
    settings: { priceSettings: { minPrice: 0, maxPrice: 100, defaultPrice: 50 } },
    ...overrides,
} as Property);
describe('joinUsersWithChannex — orphaned owner (NEW behavior)', () => {
    throw new Error("public-skeleton: not implemented");
});

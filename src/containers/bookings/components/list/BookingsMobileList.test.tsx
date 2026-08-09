import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
vi.mock('@/containers/bookings/hooks/useBookingsViewport', () => ({
    useBookingsViewport: () => 'mobile'
}));
vi.mock('next-intl', () => ({
    useTranslations: () => (key: string) => key,
    useLocale: () => 'ru'
}));
import { BookingsMobileList } from './BookingsMobileList';
import type { Property } from '@/api/properties/types';
import type { Booking } from '@/api/bookings/types';
const property: Property = {
    _id: 'prop-1',
    title: 'Twin B&B',
    type: 'apartment',
    defaultCurrency: 'USD'
} as Property;
const baseBooking: Booking = {
    _id: 'bk-1',
    propertyId: 'prop-1',
    source: 'website',
    dates: { start: new Date('2026-07-10').getTime(), end: new Date('2026-07-12').getTime() },
    status: 'confirmed',
    paymentDetails: { method: 'cash', status: 'pending' },
    customerDetails: { firstName: 'Anya', lastName: 'Lee', email: 'a@example.com' },
    totalPrice: 220,
    currency: 'USD'
} as Booking;
beforeEach(() => {
    throw new Error("public-skeleton: not implemented");
});
describe('BookingsMobileList', () => {
    throw new Error("public-skeleton: not implemented");
});

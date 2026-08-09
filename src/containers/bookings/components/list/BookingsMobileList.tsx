'use client';
import { ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useLocale } from '@/hooks/useLocale';
import { BookingMobileCard } from './BookingMobileCard';
import type { Booking } from '@/api/bookings/types';
import type { Property } from '@/api/properties/types';
interface BookingsMobileListProps {
    bookings: Booking[];
    loading: boolean;
    page: number;
    total: number;
    propertyMap: Map<string, Property>;
    onView: (booking: Booking) => void;
    onCancel: (booking: Booking) => void;
    pendingId: string | null;
    canWrite: boolean;
    onPageChange: (page: number) => void;
    displayCurrency?: string;
    convert?: (amount: number, from: string, to: string) => number;
}
export function BookingsMobileList({ bookings, loading, page, total, propertyMap, onView, onCancel, pendingId, canWrite, onPageChange, displayCurrency, convert }: BookingsMobileListProps) {
    throw new Error("public-skeleton: not implemented");
}

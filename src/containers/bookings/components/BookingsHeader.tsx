'use client';
import { Plus } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { type OwnerOption, OwnerFilter } from '@/components/custom/OwnerFilter';
import { SearchInput } from '@/components/custom/SearchInput';
import { Button } from '@/components/ui/button';
import { BookingsFiltersMenu, type PropertyOption } from './BookingsFiltersMenu';
import type { BookingFilters } from '../types';
export interface BookingsHeaderStats {
    /** Number of bookings with status `confirmed` and start date in [startOfToday, endOfToday]. */
    arrivalsToday: number;
    /** Number of bookings with status `pending`. */
    pending: number;
    /** Sum of `totalPrice` for non-cancelled bookings in the visible range, in display currency. */
    outstanding: number;
    /** Display currency for `outstanding` — appended as ISO code. */
    displayCurrency?: string;
}
interface BookingsHeaderProps {
    customer: string;
    onCustomerChange: (value: string) => void;
    onAdd: () => void;
    filters: BookingFilters;
    onFiltersChange: (next: BookingFilters) => void;
    propertyOptions: PropertyOption[];
    propertyTypeOptions: string[];
    regionOptions: string[];
    /** RBAC: when `false`, the "Add booking" button is hidden (client + super_admin are read-only on bookings). */
    canWrite: boolean;
    /**
     * Number of channex-linked properties visible to the caller on this
     * page. The "Add booking" CTA is hidden when this is `0` — there is
     * no property to attach a new booking to, so the action would just
     * bounce the user to an empty form. `BookingsLinkedEmpty` renders
     * the manager-contact hint in that case instead.
     */
    propertiesCount?: number;
    /** Today's operational stats — replaces the static subtitle with a value-led row. */
    stats?: BookingsHeaderStats;
    /** Imperative ref to the search input — exposed so the keyboard layer can focus it on `/`. */
    searchInputRef?: React.RefObject<HTMLInputElement | null>;
    /** Staff-only owner filter — `?ownerId=` scopes bookings/rates to a single client. */
    ownerFilterValue?: string;
    onOwnerFilterChange?: (value: string) => void;
    ownerOptions?: OwnerOption[];
    /** When `false`, the owner dropdown renders nothing (used to gate to staff). */
    showOwnerFilter?: boolean;
}
const ALL_OWNERS = 'all';
/**
 * Stateless header row: title, today's operational stats (replaces the
 * static subtitle with a value-led row), customer search with clear-X,
 * the Filters popover, and the "Add booking" action. The calendar/list
 * view switch lives in the sidebar now (separate routes), not here.
 *
 * The owner filter mirrors the `PropertiesHeader` pattern — inline
 * alongside search, staff-only, server-side scoped via `?ownerId=`.
 */
export function BookingsHeader({ customer, onCustomerChange, onAdd, filters, onFiltersChange, propertyOptions, propertyTypeOptions, regionOptions, canWrite, propertiesCount = 0, stats, searchInputRef, ownerFilterValue, onOwnerFilterChange, ownerOptions, showOwnerFilter = false }: BookingsHeaderProps) {
    throw new Error("public-skeleton: not implemented");
}

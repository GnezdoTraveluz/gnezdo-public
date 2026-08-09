'use client';
import { SlidersHorizontal, X } from 'lucide-react';
import { OwnerFilter, type OwnerOption } from '@/components/custom/OwnerFilter';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { ModerationFilter, PropertiesFilters, PropertyTypeFilter, SyncStatusFilter } from '../types';
export interface PropertiesFiltersMenuLabels {
    filtersButton: string;
    reset: string;
    typeLabel: string;
    typeAll: string;
    typeApartment: string;
    typeHotel: string;
    typeHostel: string;
    typeCamping: string;
    moderationLabel: string;
    moderationAll: string;
    moderationPending: string;
    moderationApproved: string;
    moderationRejected: string;
    syncLabel: string;
    syncAll: string;
    syncLinked: string;
    syncUnlinked: string;
    syncSynced: string;
    syncOutOfSync: string;
    syncFailed: string;
    syncNever: string;
    ownerLabel: string;
    ownerAll: string;
}
interface PropertiesFiltersMenuProps {
    filters: PropertiesFilters;
    onChange: (next: PropertiesFilters) => void;
    ownerOptions: OwnerOption[];
    labels: PropertiesFiltersMenuLabels;
}
/**
 * Single "Filters" popover — all dropdown filters stacked vertically inside
 * one panel. Mirrors `BookingsFiltersMenu` (containers/bookings/...): state
 * lives in the parent (`PropertiesUI`), this component only reads `filters`
 * and emits the next value via `onChange`.
 *
 * Active-count badge counts DIMENSIONS, not individual values — three
 * filtered properties still count as one active dimension.
 */
export function PropertiesFiltersMenu({ filters, onChange, ownerOptions, labels }: PropertiesFiltersMenuProps) {
    throw new Error("public-skeleton: not implemented");
}

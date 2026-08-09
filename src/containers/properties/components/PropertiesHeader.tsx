'use client';
import { Plus } from 'lucide-react';
import { OwnerFilter, type OwnerOption } from '@/components/custom/OwnerFilter';
import { SearchInput } from '@/components/custom/SearchInput';
import { Button } from '@/components/ui/button';
interface PropertiesHeaderProps {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    addLabel: string;
    search: string;
    onSearchChange: (value: string) => void;
    onAdd: () => void;
    /** Hide the Add button. Defaults to `true`. Set `false` for read-only viewers (superadmin). */
    showAdd?: boolean;
    /** Owner filter — staff-only inline dropdown alongside search. */
    ownerFilterValue?: string;
    onOwnerFilterChange?: (value: string) => void;
    ownerOptions?: OwnerOption[];
    /** When `false`, the owner dropdown renders nothing (used to gate to staff). */
    showOwnerFilter?: boolean;
    /** Label for the "All owners" option + dropdown placeholder. */
    ownerAllLabel?: string;
}
/**
 * Stateless — page title block with search input, owner filter (staff-only),
 * and primary action. The owner filter used to live in the
 * `PropertiesFiltersMenu` popover alongside three other dropdowns; the
 * other three were dropped (not actionable for operators in the day-to-day
 * flow), so the owner dropdown was promoted here next to search for a
 * single-click filter surface.
 */
export function PropertiesHeader({ title, subtitle, searchPlaceholder, addLabel, search, onSearchChange, onAdd, showAdd = true, ownerFilterValue, onOwnerFilterChange, ownerOptions, showOwnerFilter = false, ownerAllLabel }: PropertiesHeaderProps) {
    throw new Error("public-skeleton: not implemented");
}

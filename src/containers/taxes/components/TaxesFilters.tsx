'use client';
import { useTranslations } from 'next-intl';
import { SearchInput } from '@/components/custom/SearchInput';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { isManager, isSuperadmin, type Role } from '@/lib/rbac/roles';
import type { User } from '@/api/users/types';
import type { ReactNode } from 'react';
interface TaxesFiltersProps {
    search: string;
    onSearchChange: (value: string) => void;
    ownerFilter: string;
    onOwnerFilterChange: (value: string) => void;
    users: User[];
    /** Cookie-derived role — used to gate the owner dropdown (staff only). */
    role: Role | null;
    /** Right-aligned slot for the page-level "+ New tax" CTA. */
    rightSlot?: ReactNode;
    /** Disables both inputs while a paginated fetch is in flight. */
    disabled?: boolean;
}
/**
 * Container-local search + owner filter strip for the taxes table.
 * Mirrors `PoliciesFilters.tsx` 1:1 — same role gating, same layout, same
 * dropdown wiring. Kept as a sibling file rather than shared because the
 * `useTranslations` namespace differs.
 */
export function TaxesFilters({ search, onSearchChange, ownerFilter, onOwnerFilterChange, users, role, rightSlot, disabled }: TaxesFiltersProps) {
    throw new Error("public-skeleton: not implemented");
}

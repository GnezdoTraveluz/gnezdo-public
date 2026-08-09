'use client';
import { useTranslations } from 'next-intl';
import { SearchInput } from '@/components/custom/SearchInput';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { isManager, isSuperadmin, type Role } from '@/lib/rbac/roles';
import type { User } from '@/api/users/types';
import type { ReactNode } from 'react';
interface PoliciesFiltersProps {
    search: string;
    onSearchChange: (value: string) => void;
    ownerFilter: string;
    onOwnerFilterChange: (value: string) => void;
    users: User[];
    /** Cookie-derived role — used to gate the owner dropdown (staff only). */
    role: Role | null;
    /** Right-aligned slot for the page-level "+ New policy" CTA. */
    rightSlot?: ReactNode;
    /** Disables both inputs while a paginated fetch is in flight. */
    disabled?: boolean;
}
/**
 * Container-local search + owner filter strip for the policies table.
 * The owner dropdown is gated to staff (`manager` + `super_admin`) —
 * mirrors the gating pattern in `PropertiesFilters`. Clients always
 * see all rows today (no data scope change), but a dropdown is
 * meaningless for them so it stays hidden.
 */
export function PoliciesFilters({ search, onSearchChange, ownerFilter, onOwnerFilterChange, users, role, rightSlot, disabled }: PoliciesFiltersProps) {
    throw new Error("public-skeleton: not implemented");
}

'use client';
import { useTranslations } from 'next-intl';
import { SearchInput } from '@/components/custom/SearchInput';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { UserGroup } from '../types';
interface UsersFiltersProps {
    search: string;
    onSearchChange: (value: string) => void;
    groupFilter: string;
    onGroupFilterChange: (value: string) => void;
    groups: UserGroup[];
}
/**
 * Container-local search + group filter strip. Shown only when there are
 * any groups — otherwise the dropdown is hidden (no point filtering on an
 * empty list).
 */
export function UsersFilters({ search, onSearchChange, groupFilter, onGroupFilterChange, groups }: UsersFiltersProps) {
    throw new Error("public-skeleton: not implemented");
}

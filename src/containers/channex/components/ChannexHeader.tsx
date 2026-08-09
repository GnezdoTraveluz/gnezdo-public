'use client';
import { SearchInput } from '@/components/custom/SearchInput';
interface ChannexHeaderProps {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    search: string;
    onSearchChange: (value: string) => void;
}
/**
 * Stateless — page title block with search input. No primary action button
 * because the channex list is read-only (manager view, not a CRUD entry point).
 */
export function ChannexHeader({ title, subtitle, searchPlaceholder, search, onSearchChange }: ChannexHeaderProps) {
    throw new Error("public-skeleton: not implemented");
}

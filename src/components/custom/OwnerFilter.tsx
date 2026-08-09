'use client';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
export interface OwnerOption {
    id: string;
    fullName?: string | null;
    email?: string | null;
}
type OwnerFilterProps = {
    /** Selected owner id, or "all" for no filter. */
    value: string;
    onChange: (value: string) => void;
    /** Full list of owner accounts to choose from. */
    users: OwnerOption[];
    /**
     * Whether this filter should render at all. Superadmin-only in the
     * legacy app — pass `isSuperadmin` (or similar) from the caller.
     * TODO: wire to a shared role/users query (useIsSuperadmin + useListUsers) once available.
     */
    visible: boolean;
    className?: string;
    placeholder?: string;
};
/**
 * Dropdown that filters a list by owning user. Renders nothing when
 * `visible` is false, so callers can drop it in unconditionally.
 */
export function OwnerFilter({ value, onChange, users, visible, className, placeholder = 'Все пользователи' }: OwnerFilterProps) {
    throw new Error("public-skeleton: not implemented");
}

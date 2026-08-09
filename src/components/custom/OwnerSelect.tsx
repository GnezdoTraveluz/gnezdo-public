'use client';
import { useTranslations } from 'next-intl';
import { Select, SelectContent, SelectEmpty, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
export interface OwnerSelectUser {
    id: string;
    fullName?: string | null;
    email?: string | null;
    phone?: string | null;
    role: string;
}
type OwnerSelectProps = {
    value: string;
    onChange: (value: string) => void;
    /** Full user list; this component filters to role === 'client' internally. */
    users: OwnerSelectUser[];
    /**
     * Whether this selector should render. Manager/superadmin-only.
     * Caller decides visibility via `useIsManager() || useIsSuperadmin()` — this
     * component fetches no data itself and stays a controlled picker.
     */
    visible: boolean;
    className?: string;
    /** Loading state for the dropdown — surfaces an inline affordance in the trigger. */
    loading?: boolean;
};
/**
 * Manager/superadmin-only dropdown that assigns a new property to a user.
 * Only shows accounts with role="client" (the canonical role for property owners —
 * was "user" in the legacy vocabulary, now unified via Phase A of the RBAC plan).
 * Renders nothing when `visible` is false.
 *
 * Empty state: when no clients are available we still render the trigger
 * (so the operator sees the control exists) but show a `SelectEmpty`
 * row inside the popover so it's obvious why the list is empty instead
 * of looking like a broken picker. The empty copy is i18n-keyed and the
 * parent decides the wording; we provide a sensible default.
 */
export function OwnerSelect({ value, onChange, users, visible, className, loading }: OwnerSelectProps) {
    throw new Error("public-skeleton: not implemented");
}

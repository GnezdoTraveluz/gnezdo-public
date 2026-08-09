'use client';
import { Check, ChevronDown, UserRound } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
export interface ClientUserSwitcherOption {
    id: string;
    fullName?: string | null;
    email?: string | null;
}
interface ClientUserSwitcherLabels {
    placeholder: string;
    section: string;
    empty: string;
}
interface ClientUserSwitcherProps {
    /** Client-role accounts (manager / super_admin scope). */
    users: ClientUserSwitcherOption[];
    /** Currently-selected client user id (from `?clientUserId=`). */
    current?: string;
    /** Pick callback — parent owns URL routing + SSR re-run. */
    onPick: (clientUserId: string) => void;
    /**
     * Optional clear-callback — fired when the operator picks the
     * "All clients" entry. Lets the manager widen back to the full
     * cross-client view without navigating away.
     */
    onClear?: () => void;
    /** Label for the "All clients" entry that fires `onClear`. */
    allLabel?: string;
    labels: ClientUserSwitcherLabels;
}
/**
 * Dropdown picker for the wizard's Step 1 surface, kept around after
 * the wizard stepper was removed so a manager can swap the active
 * client user without navigating to a separate route. Single-property
 * mode renders a read-only badge when only one user exists.
 *
 * Pure UI — no router, no cookie, no fetch. Parent writes the
 * selection to `?clientUserId=` and the SSR re-renders the page with
 * the new owner's property list.
 */
export function ClientUserSwitcher({ users, current, onPick, onClear, allLabel, labels }: ClientUserSwitcherProps) {
    throw new Error("public-skeleton: not implemented");
}
/** Symbol reserved — kept to avoid breaking any leftover imports during
 *  the wizard-strip rollout; safe to remove once the build is green. */
export const _wizardStripMarker = 'Step 1 of the old wizard moved to ClientUserSwitcher';

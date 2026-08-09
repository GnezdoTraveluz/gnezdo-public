'use client';
import { Building2, Check, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
export interface RatesPropertySwitcherOption {
    _id: string;
    title: string;
    city?: string;
}
interface RatesPropertySwitcherLabels {
    /** Trigger-button label when nothing is selected. */
    placeholder: string;
    /** "Properties" group label above the dropdown entries. */
    section: string;
    /** Empty-state label — component returns null when no properties exist. */
    empty: string;
}
interface RatesPropertySwitcherProps {
    properties: RatesPropertySwitcherOption[];
    /** Currently-selected local property id. */
    current?: string;
    /**
     * Property picked from the dropdown. The parent owns URL routing
     * and the ARI fetch — this component only renders the UI and
     * forwards the pick upward.
     */
    onPick: (propertyId: string) => void;
    /**
     * Optional clear-callback — fired when the operator picks the
     * "All properties" entry. Lets the manager widen back to the
     * full set without having to use a different navigation path.
     */
    onClear?: () => void;
    /** Label for the "All properties" entry that fires `onClear`. */
    allLabel?: string;
    labels: RatesPropertySwitcherLabels;
}
/**
 * URL-scoped property dropdown for the rates page header / picker.
 * Pure UI — no router, no cookie, no fetch. The parent writes the
 * selection to `?propertyId=` in the URL and the SSR re-renders the
 * page with the new property's data.
 */
export function RatesPropertySwitcher({ properties, current, onPick, onClear, allLabel, labels }: RatesPropertySwitcherProps) {
    throw new Error("public-skeleton: not implemented");
}

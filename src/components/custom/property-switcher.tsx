'use client';
import { Building2, Check, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { useSelectedProperty } from '@/hooks/useSelectedProperty';
import { cn } from '@/lib/utils';
export interface PropertySwitcherOption {
    _id: string;
    title: string;
    city?: string;
    type?: string;
}
interface PropertySwitcherLabels {
    /** Trigger-button label when nothing is selected (falls through to placeholder). */
    placeholder: string;
    /** "All properties" pseudo-entry shown when not filtering. */
    all: string;
    /** Empty-state label when the user has no properties (component renders null instead). */
    empty: string;
}
interface PropertySwitcherProps {
    properties: PropertySwitcherOption[];
    current?: string;
    labels: PropertySwitcherLabels;
    /**
     * Compact mode — trigger is a single icon button (no text) that opens
     * the same dropdown. Used by the sidebar's `collapsible="icon"` rail
     * where the full button would overflow the 48px column. The dropdown
     * content (positioned by Popover) renders at its natural width.
     */
    compact?: boolean;
}
/**
 * Top-bar / sidebar dropdown that lets the operator scope every page to
 * a single property. Persists via the `selectedPropertyId` cookie and
 * triggers an SSR refresh on pick so server fetches re-run with the new
 * scope.
 *
 * Render behaviour:
 *   - `properties.length === 0` → renders nothing (no properties → no
 *     switcher to confuse the user with).
 *   - `properties.length === 1` → renders a read-only badge with the
 *     single property's title (no menu; clients with one property have
 *     nothing to choose).
 *   - `properties.length >= 2` → full DropdownMenu with all + each row.
 *     In compact mode, the trigger is icon-only.
 *
 * Modeled after `currency-switcher.tsx` (same DropdownMenu shape, same
 * cookie-write + router.refresh() pattern via `useSelectedProperty`).
 */
export function PropertySwitcher({ properties, current, labels, compact = false }: PropertySwitcherProps) {
    throw new Error("public-skeleton: not implemented");
}

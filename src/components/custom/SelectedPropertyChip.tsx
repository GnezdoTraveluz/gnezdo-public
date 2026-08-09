'use client';
import { Building2, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { useSelectedProperty } from '@/hooks/useSelectedProperty';
import { cn } from '@/lib/utils';
interface SelectedPropertyChipProps {
    /** The currently-selected property id (from cookie via SSR page). */
    propertyId: string | null;
    /** Resolved property title — looked up by the page against its `properties` prop. */
    title: string | null | undefined;
    /**
     * Additional CSS classes for the wrapper — typically used to position
     * the chip (e.g. `className="ml-2"` next to a page heading).
     */
    className?: string;
}
interface SelectedPropertyChipLabels {
    /** Visible label, e.g. "Filtering by:" / "Фильтр по:". */
    prefix: string;
    /** "Clear filter" tooltip on the X button. */
    clear: string;
}
/**
 * Persistent visual indicator that the sidebar `PropertySwitcher` is
 * actively scoping the current page. Renders nothing when no property is
 * selected (the cookie is empty) — the page is showing its unfiltered
 * data and the chip would be noise.
 *
 * Placement: inline at the page header (next to the page title or above
 * the toolbar). The chip is the SAME visual on every page so operators
 * learn "if it's lit, I'm scoped" without reading per-page copy.
 *
 * Action: the X clears the cookie via `useSelectedProperty().clear()` and
 * triggers `router.refresh()` — same contract as the sidebar's "All
 * properties" entry.
 */
export function SelectedPropertyChip({ propertyId, title, className }: SelectedPropertyChipProps) {
    throw new Error("public-skeleton: not implemented");
}

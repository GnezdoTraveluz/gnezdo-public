'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import type { Facility } from '@/api/facilities/types';
// Controlled, presentational picker. The parent is responsible for fetching
// `options` (server already filters by the active locale via the `lang`
// query on `properties/facilities.find`).
export interface ChannexFacility {
    id: string;
    title: string;
    category?: string | null;
}
interface FacilitiesSelectProps {
    /** Selected facility ids. */
    facilities: string[];
    onFacilitiesChange: (v: string[]) => void;
    /** Full list of selectable facilities. */
    options: ChannexFacility[];
    isLoading?: boolean;
    labels?: {
        selected?: (count: number) => string;
        none?: string;
        search?: string;
        empty?: string;
        loading?: string;
        groupUncategorized?: string;
        remove?: (name: string) => string;
        clearAll?: string;
        /** Affordance text shown below the scroll container when more rows are off-screen. */
        scrollHint?: string;
        /**
         * Localized labels for the canonical 9 facility categories, keyed by
         * the raw backend category string (e.g. `food_and_drink` →
         * `"Food & drink"` / `"Питание"` / ...). Categories present in
         * `options` but absent from this map fall back to the raw key so a
         * future backend-added category still renders something readable.
         */
        categoryLabels?: Record<string, string>;
    };
}
/**
 * Canonical order for the 9 facility categories recognized by the
 * `property_form.facilities_category_*` i18n keys. Drives the tab strip
 * ordering so the same categories appear in the same left-to-right order
 * across every locale and every form load, regardless of the
 * non-deterministic ordering the backend returns them in.
 */
const CANONICAL_CATEGORIES = [
    'activities',
    'food_and_drink',
    'general',
    'outdoors',
    'parking',
    'pets',
    'safety_and_security',
    'services',
    'sustainable_practice'
] as const;
/**
 * Aliases for category strings the backend has stored with typos or
 * casing variants. The Channex sync at
 * `gnezdo-back/src/scripts/sync-facilities.ts` stores `attributes.category`
 * verbatim from the upstream API, so a misspelling like `activites` ends up
 * in the DB and would otherwise miss both the canonical ordering AND the
 * `categoryLabels` lookup (falling back to the raw key in the tab strip).
 *
 * Each entry maps the raw key found in the data → the canonical key
 * recognized by `categoryLabels` + `CANONICAL_CATEGORIES`. Keys are matched
 * case-insensitively; whitespace is trimmed by the caller before lookup.
 *
 * Keep this list small — it only exists to paper over known data issues.
 * The canonical source of truth is `CANONICAL_CATEGORIES`.
 */
const CATEGORY_ALIASES: Record<string, (typeof CANONICAL_CATEGORIES)[number]> = {
    activites: 'activities',
    Activities: 'activities'
};
/** Normalize a raw backend category key to its canonical form, or return it unchanged. */
function canonicalizeCategory(raw: string): string {
    throw new Error("public-skeleton: not implemented");
}
// Row count above which the scrollbar + hint become meaningful. Matches the
// previous `PAGE_SIZE` so the hint never appears when the grid fits without
// scrolling.
const SCROLL_THRESHOLD = 35;
// Fixed visible height — preserves the original ~7-row window (~62px/row
// including padding + 8px wrapper padding). The grid scrolls inside this box.
const SCROLL_MAX_HEIGHT = 'max-h-[29rem]';
const DEFAULT_LABELS: Required<NonNullable<FacilitiesSelectProps['labels']>> = {
    selected: (count: number) => `${count} selected`,
    none: 'No facilities selected',
    search: 'Search facilities...',
    empty: 'Nothing found',
    loading: 'Loading...',
    groupUncategorized: 'Other',
    remove: (name: string) => `Remove ${name}`,
    clearAll: 'Clear all',
    scrollHint: 'Scroll to see more',
    categoryLabels: {}
};
/**
 * Resolve the active locale's title from a Facility row. The sync script
 * (gnezdo-back/src/scripts/sync-facilities.ts) writes `titleByLang.{ru,en,uz}`
 * for every row; for facilities the source Channex API only returns an English
 * string, so the AI step mirrors it across the three slots. The picker falls
 * back to the raw `title` when the requested lang slot is empty (defensive
 * for any future partial-fill case).
 */
function resolveTitle(f: Facility, locale: string): string {
    throw new Error("public-skeleton: not implemented");
}
/**
 * Grid-based multi-select for the property form's facilities field.
 *
 * - 5 columns; rows flow vertically inside a fixed-height scrollable area.
 * - Search input at top filters by title + category across the whole list.
 * - Tabs below the search field group rows by category. Empty/null category
 *   rows live under an "Other" tab (only rendered when at least one row is
 *   uncategorized). Toggling tabs does NOT reset the search or selection.
 * - Selected count + clear-all shown only when ≥ 1 is picked.
 * - Scroll hint rendered under the grid only when more rows are off-screen.
 *
 * Locale-aware: pass the active `locale` (e.g. `'ru'`) so each row shows the
 * caller-resolved title. The parent (server component) fetches all rows via
 * `fetchAllFacilities` in a single `paginate:false` request.
 */
export function FacilitiesSelect({ facilities, onFacilitiesChange, options, isLoading, labels }: FacilitiesSelectProps) {
    throw new Error("public-skeleton: not implemented");
}
export { resolveTitle };

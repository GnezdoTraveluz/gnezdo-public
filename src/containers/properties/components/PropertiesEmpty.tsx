'use client';
import { Home as HomeIcon, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import type { FilterKey } from '../types';
interface PropertiesEmptyProps {
    filter: FilterKey;
    search: string;
    noResultsLabel: string;
    emptyAllLabel: string;
    /** Visible "Add your first property" CTA — only shown when the empty
     *  is *fresh* (no filter, no search) AND the user is allowed to add
     *  (clients and managers; superadmin in this app is read-only). */
    onAdd?: () => void;
    addLabel?: string;
}
/**
 * Stateless — full-width empty state. Two variants:
 *
 *   - Fresh (no filter, no search): message + an "Add your first property"
 *     CTA. The CTA guides the operator forward instead of leaving them
 *     staring at "Nothing here."
 *
 *   - Filtered/searched: just the no-results message + a hint to clear
 *     the filter. No CTA — adding a new property doesn't address the
 *     user's actual question (they're looking for an existing one).
 *
 * Layout uses `min-h` instead of a viewport subtraction so the empty
 * card adapts to sidebar/topbar chrome and locale height changes.
 */
export function PropertiesEmpty({ filter, search, noResultsLabel, emptyAllLabel, onAdd, addLabel }: PropertiesEmptyProps) {
    throw new Error("public-skeleton: not implemented");
}

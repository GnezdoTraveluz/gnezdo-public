'use client';
import { Eye, Pencil, Plus, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatTaxValue } from '@/utils/formatTaxValue';
import type { DraftTax, ExistingTaxRef } from '../../types';
interface TaxesSectionProps {
    existing: ExistingTaxRef[];
    drafts: DraftTax[];
    onRemoveExisting: (id: string) => void;
    onRemoveDraft: (localId: string) => void;
    onEditDraft: (localId: string) => void;
    onEdit: (id: string) => void;
    /** Read-only viewer for an attached tax — used by the "Explore"
     *  action on system rows where Edit is hidden (BE blocks patch on
     *  `isSystem: true` for non-superadmin). The drawer opens in `view`
     *  mode so every field is rendered disabled but still readable. */
    onExplore: (id: string) => void;
    onAdd: () => void;
}
/**
 * Renders each attached (existing) tax as a row showing its title, kind /
 * type / logic as inline pills, and amount + currency on the right. Each
 * row has edit (pencil) + detach (X) actions.
 *
 * Drafts (created via the drawer in create mode but not yet persisted)
 * render as small chips with the title — same shape as before.
 */
export function TaxesSection({ existing, drafts, onRemoveExisting, onRemoveDraft, onEditDraft, onEdit, onExplore, onAdd }: TaxesSectionProps) {
    throw new Error("public-skeleton: not implemented");
}

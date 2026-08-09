'use client';
import { Eye, Pencil, Plus, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { DraftPolicy, ExistingPolicyRef } from '../../types';
interface PoliciesSectionProps {
    existing: ExistingPolicyRef | null;
    draft: DraftPolicy | null;
    onRemoveExisting: () => void;
    onRemoveDraft: () => void;
    onEditDraft: (localId: string) => void;
    onEdit: (id: string) => void;
    /** Read-only viewer for the attached policy — used by the "Explore"
     *  action on system rows where Edit is hidden (BE blocks patch on
     *  `isSystem: true` for non-superadmin). The drawer opens in `view`
     *  mode so every field is rendered disabled but still readable. */
    onExplore: (id: string) => void;
    onAdd: () => void;
}
/**
 * Renders either:
 * - the attached (existing) policy as a summary card with edit + detach icons,
 *   OR
 * - a single draft chip when the user has opened the drawer in create mode,
 * OR
 * - an empty-state hint with the "Add policy" CTA.
 *
 * The attached policy's populated fields (general / pets / smoking /
 * internet / parking / cleaning / cancellation pills) are shown directly,
 * so the user sees what the policy actually contains — not just a chip.
 */
export function PoliciesSection({ existing, draft, onRemoveExisting, onRemoveDraft, onEditDraft, onEdit, onExplore, onAdd }: PoliciesSectionProps) {
    throw new Error("public-skeleton: not implemented");
}

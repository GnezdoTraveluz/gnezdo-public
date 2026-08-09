'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import { Check, Plus, Search } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sheet, SheetContent, SheetFooter, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { policySchema, type PolicyFormValues } from '../../schemas/policySchema';
import { POLICY_FORM_DEFAULTS, PolicyForm } from './PolicyForm';
import type { Policy, PolicyCreateData } from '@/api/policies/types';
interface PolicyDrawerProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    /** Create-mode callback — receives a fresh `PolicyCreateData` draft. */
    onSave: (data: PolicyCreateData) => void;
    /** Edit-mode callback — receives the new `PolicyCreateData` payload. Should call `updatePolicy` and return the updated policy. */
    onUpdate?: (data: PolicyCreateData) => Promise<Policy>;
    /** When set, the drawer pre-fills from this policy and calls `onUpdate` instead of `onSave` on submit. */
    initialValues?: PolicyCreateData;
    /** Controls which view the drawer renders:
     *  - `'create'` (default) — blank create form, calls `onSave`.
     *  - `'edit'` — pre-fills from `initialValues`, calls `onUpdate`.
     *  - `'view'` — read-only detail view; pre-fills from `initialValues`,
     *    every field is rendered with `disabled={true}` and the submit
     *    button is hidden. `onSave` / `onUpdate` are not invoked.
     *  - `'selector'` — shows existing policies list. The selector-only props below
     *    (`availablePolicies`, `onSelectExisting`, `onCreateNew`) become meaningful. */
    mode?: 'view' | 'create' | 'edit' | 'selector';
    /* ---- Selector-only props (effective only when `mode === 'selector'`) ---- */
    /** Full list of selectable policies rendered in the selector. */
    availablePolicies?: Policy[];
    /** Highlights the currently-attached policy row in the selector list. */
    currentlyAttachedPolicyId?: string;
    /** Called when the user picks an existing policy from the selector list. */
    onSelectExisting?: (policy: Policy) => void;
    /** Called when the user clicks the "+ New policy" CTA at the bottom of the selector. */
    onCreateNew?: () => void;
    /** Called when the user clicks the "← Back" button while in create/edit form mode that was reached via selector. */
    onBackToSelector?: () => void;
}
/**
 * Thin Sheet wrapper around `<PolicyForm>`. Owns the form lifecycle
 * (create/edit/selector modes), the Sheet chrome, and the submit side-
 * effects (toast on edit error, close on success). The form body itself
 * lives in `PolicyForm` so the standalone CRUD page
 * (`PolicyDetailContainer`) can reuse the same UX.
 */
export function PolicyDrawer({ open, onOpenChange, onSave, onUpdate, initialValues, mode = 'create', availablePolicies, currentlyAttachedPolicyId, onSelectExisting, onCreateNew, onBackToSelector }: PolicyDrawerProps) {
    throw new Error("public-skeleton: not implemented");
}

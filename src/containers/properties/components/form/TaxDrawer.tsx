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
import { formatTaxValue } from '@/utils/formatTaxValue';
import { taxSchema, type TaxFormValues } from '../../schemas/taxSchema';
import { TaxForm, TAX_FORM_DEFAULTS } from './TaxForm';
import type { Tax, TaxCreateData } from '@/api/taxes/types';
interface TaxDrawerProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    /** Create-mode callback — receives a fresh `TaxCreateData` draft. */
    onSave: (data: TaxCreateData) => void;
    /** Edit-mode callback — receives the new `TaxCreateData` payload. Should call `updateTax` and return the updated tax. */
    onUpdate?: (data: TaxCreateData) => Promise<Tax>;
    /** When set, the drawer pre-fills from this tax and calls `onUpdate` instead of `onSave` on submit. */
    initialValues?: TaxCreateData;
    /** Controls which view the drawer renders:
     *  - `'create'` (default) — blank create form, calls `onSave`.
     *  - `'edit'` — pre-fills from `initialValues`, calls `onUpdate`.
     *  - `'view'` — pre-fills from `initialValues`, every input is disabled,
     *    the submit button is hidden, and the title switches to the
     *    `taxes.taxes_view_title` translation. Used by the taxes table's "View"
     *    row action for read-only inspection (super_admin and similar).
     *  - `'selector'` — shows existing taxes list. The selector-only props below
     *    (`availableTaxes`, `attachedTaxIds`, `onSelectExisting`, `onCreateNew`) become meaningful. */
    mode?: 'create' | 'edit' | 'view' | 'selector';
    /* ---- Selector-only props (effective only when `mode === 'selector'`) ---- */
    /** Full list of selectable taxes rendered in the selector. */
    availableTaxes?: Tax[];
    /** Currently attached tax ids — used to highlight rows in the selector. */
    attachedTaxIds?: string[];
    /** Called when the user picks a tax from the selector list. Toggle-style:
     *  the parent decides attach vs detach based on the current attachment state. */
    onSelectExisting?: (tax: Tax) => void;
    /** Called when the user clicks the "+ New tax" CTA at the bottom of the selector. */
    onCreateNew?: () => void;
    /** Called when the user clicks the "← Back" button while in create/edit form mode that was reached via selector. */
    onBackToSelector?: () => void;
}
/**
 * Thin Sheet wrapper around `<TaxForm>`. Owns the form lifecycle
 * (create/edit/selector modes), the Sheet chrome, and the submit side-
 * effects (toast on edit error, close on success). The form body itself
 * lives in `TaxForm` so the standalone CRUD page (`TaxDetailContainer`)
 * can reuse the same UX.
 */
export function TaxDrawer({ open, onOpenChange, onSave, onUpdate, initialValues, mode = 'create', availableTaxes, attachedTaxIds, onSelectExisting, onCreateNew, onBackToSelector }: TaxDrawerProps) {
    throw new Error("public-skeleton: not implemented");
}

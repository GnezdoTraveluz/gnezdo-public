'use client';
import { Loader2, Plus, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useFieldArray } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CURRENCIES } from '@/utils/config';
import { taxKindValues, taxLogicValues, taxTypeValues, type TaxFormValues } from '../../schemas/taxSchema';
import { NumberField } from './NumberField';
import type { TaxCreateData } from '@/api/taxes/types';
import type { UseFormReturn } from 'react-hook-form';
/**
 * Defaults for a blank `TaxFormValues` — same shape as `TaxDrawer`'s old
 * inline defaults. Used by both `TaxDrawer` (drawer create-mode) and
 * `TaxDetailContainer` (CRUD create-mode) when the caller doesn't supply
 * `initialValues`.
 */
export const TAX_FORM_DEFAULTS: TaxFormValues = {
    title: '',
    type: 'exclusive',
    logic: 'percent',
    taxType: 'tax',
    currency: 'UZS',
    amount: 0
};
interface TaxFormProps {
    /** The RHF instance to wire to. Caller owns its lifecycle. */
    form: UseFormReturn<TaxFormValues>;
    /**
     * Submit handler — receives the validated `TaxCreateData` payload.
     * The form does the `TaxFormValues` → `TaxCreateData` transformation
     * internally so callers don't duplicate the `applicableDateRanges` →
     * `applicapleDateRanges` field-name mapping (the backend uses a
     * misspelled field).
     */
    onSubmit: (data: TaxCreateData) => Promise<void> | void;
    /** Optional — flip the submit-button label. */
    submitLabel?: string;
    /** When set, renders an "← Back" button before the submit button. */
    onBack?: () => void;
    /** When set, renders a "Cancel" outline button before the submit button. */
    onCancel?: () => void;
    /** When set, the submit button shows a spinner and is disabled. */
    submitting?: boolean;
    /**
     * When `true`, every input/select in the form is rendered read-only and
     * the "Add range" / "Remove range" controls are hidden. Used by the
     * tax drawer's `view` mode so super_admin (and similar read-only
     * callers) can inspect a record without mutating it.
     */
    disabled?: boolean;
    /**
     * Renders an explicit submit button at the bottom. Callers that manage
     * their own submit UX (e.g. the view-mode drawer that hides the bar
     * entirely) set this to `false` to suppress the form's footer.
     */
    showSubmit?: boolean;
}
/**
 * Full tax/fee form — reusable across the property-edit drawer
 * (`TaxDrawer`) and the standalone CRUD pages (`TaxDetailContainer`).
 *
 * Renders one `Card` with every tax field (title, kind/type/logic,
 * amount/currency, maxNights/skipNights, applicable date ranges as
 * `useFieldArray`). Cancel/back buttons and the submit button live at
 * the bottom — wired through props so callers control the navigation
 * side-effects (close drawer, navigate to list, etc.).
 *
 * Note: the backend's wire field is misspelled (`applicapleDateRanges`)
 * — the form schema uses the correctly-spelled `applicableDateRanges`,
 * and this component remaps it inside `handleSubmit` so consumers don't
 * have to.
 */
export function TaxForm({ form, onSubmit, submitLabel, onBack, onCancel, submitting, disabled = false, showSubmit = true }: TaxFormProps) {
    throw new Error("public-skeleton: not implemented");
}

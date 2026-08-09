'use client';
import { Loader2, Plus, Trash2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Card, CardAction, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CURRENCIES } from '@/utils/config';
import { afterReservationPolicyTypeValues, deadlineBasedCancellationDeadlineTypeValues, deadlineBasedCancellationModeValues, deadlineBasedCancellationTypeValues, guaranteePaymentTypeValues, internetCoverageValues, internetPolicyTypeValues, nonShowPolicyTypeValues, parkingPolicyTypeValues, parkingPropertyTypeValues, parkingReservationTypeValues, paymentTypeValues, petsPolicyTypeValues, smokingPolicyTypeValues, type CancellationPolicyFormValues, type PolicyFormValues } from '../../schemas/policySchema';
import { NumberField } from './NumberField';
import { SegmentedField } from './SegmentedField';
import { TimeField } from './TimeField';
import type { PolicyCreateData } from '@/api/policies/types';
import type { UseFormReturn } from 'react-hook-form';
const CANCELLATION_DEFAULTS: CancellationPolicyFormValues = {
    title: '',
    currency: 'USD',
    guaranteePaymentType: 'non-required',
    afterReservationPolicyType: 'free',
    deadlineBasedCancellation: false,
    nonShowPolicyType: 'default'
};
/**
 * Defaults for a blank `PolicyFormValues` — same shape as
 * `PolicyDrawer`'s old inline defaults. Used by both `PolicyDrawer`
 * (drawer create-mode) and `PolicyDetailContainer` (CRUD create-mode)
 * when the caller doesn't supply `initialValues`.
 */
export const POLICY_FORM_DEFAULTS: PolicyFormValues = {
    generalPolicy: {
        title: '',
        currency: 'USD',
        checkInFrom: '14:00',
        checkInTo: '22:00',
        checkOutFrom: '08:00',
        checkOutTo: '12:00',
        selfCheckIn: false,
        maxGuests: 2,
        onlyAdults: false,
        infantMaxAge: 2,
        childrenMaxAge: 12
    },
    petsPolicy: {
        petsPolicyType: 'no-pets'
    },
    smokingPolicy: {
        smokingPolicyType: 'no-smoking'
    },
    internetPolicy: {
        internetPolicyType: 'no-internet',
        paymentType: undefined
    },
    parkingPolicy: {
        parkingPolicyType: 'none'
    },
    cleaningPolicy: {
        enhancedCleaning: false
    },
    cancellationPolicy: undefined
};
interface PolicyFormProps {
    /** The RHF instance to wire to. Caller owns its lifecycle. */
    form: UseFormReturn<PolicyFormValues>;
    /**
     * Submit handler — receives the validated `PolicyCreateData` payload.
     * The form does the `PolicyFormValues` → `PolicyCreateData`
     * transformation internally so callers don't duplicate the field-omit
     * logic.
     */
    onSubmit: (data: PolicyCreateData) => Promise<void> | void;
    /** Optional — flip the submit-button label & subhead. */
    submitLabel?: string;
    /** When set, renders an "← Back" button before the submit button. */
    onBack?: () => void;
    /** When set, renders a "Cancel" outline button before the submit button. */
    onCancel?: () => void;
    /** When set, the submit button shows a spinner and is disabled. */
    submitting?: boolean;
    /**
     * Read-only mode — every input/select is rendered with `disabled={true}`
     * and the submit/cancel/back buttons are hidden. Used by the
     * drawer's view mode (e.g. super_admin row "View" button) to render
     * the same fields without making them editable.
     */
    disabled?: boolean;
}
/**
 * Full seven-section policy form — reusable across the property-edit
 * drawer (`PolicyDrawer`) and the standalone CRUD pages
 * (`PolicyDetailContainer`).
 *
 * Wraps the form in a vertical stack of `Card` sections (general, pets,
 * smoking, internet, parking, cleaning, cancellation). The form owns its
 * local "has cancellation" toggle, rate-plan-id chip input, and the
 * remove-cancellation confirm dialog. Cancel/back buttons and the submit
 * button live at the bottom — wired through props so callers control the
 * navigation side-effects (close drawer, navigate to list, etc.).
 */
export function PolicyForm({ form, onSubmit, submitLabel, onBack, onCancel, submitting, disabled }: PolicyFormProps) {
    throw new Error("public-skeleton: not implemented");
}

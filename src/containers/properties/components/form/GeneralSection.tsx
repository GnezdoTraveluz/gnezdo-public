'use client';
import { useTranslations } from 'next-intl';
import { useFormContext } from 'react-hook-form';
import { OwnerSelect, type OwnerSelectUser } from '@/components/custom/OwnerSelect';
import { DEFAULT_COUNTRY, PhoneInput, fromE164OrFallback, toBareDigits } from '@/components/custom/PhoneInput';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CURRENCIES } from '@/utils/config';
import { FIELD_LIMITS, propertyTypeValues, type PropertyFormValues } from '../../schemas/propertyFormSchema';
import { RequiredFormLabel } from './RequiredFormLabel';
import type { Control } from 'react-hook-form';
const TYPE_LABEL_KEY: Record<(typeof propertyTypeValues)[number], string> = {
    apartment: 'type_apartment',
    hotel: 'type_hotel',
    hostel: 'type_hostel',
    camping: 'type_camping'
};
interface GeneralSectionProps {
    control: Control<PropertyFormValues>;
    /** Manager-only owner picker — pass undefined to hide. Renders as a full-width row at the bottom of the section. */
    ownerSelectProps?: {
        users: OwnerSelectUser[];
        /** Reflects the parent fetcher state; surfaces a "loading" affordance in the trigger placeholder. */
        loading?: boolean;
    };
}
/**
 * Stateless — title, type, default currency, and contact fields. Receives
 * the parent form's `control`; owns no state of its own. The owner picker
 * (manager-only, create-mode) is rendered as an additional full-width row
 * here so the operator sees ownership in the first section of the form
 * rather than as a late-appearing block at the bottom.
 */
export function GeneralSection({ control, ownerSelectProps }: GeneralSectionProps) {
    throw new Error("public-skeleton: not implemented");
}

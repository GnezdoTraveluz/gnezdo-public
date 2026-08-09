'use client';
import { ExternalLinkIcon } from 'lucide-react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { appRoutes } from '@/config/appRoutes';
import { FIELD_LIMITS, type PropertyFormValues } from '../../schemas/propertyFormSchema';
import { NumberField } from './NumberField';
import { RequiredFormLabel } from './RequiredFormLabel';
import type { Control } from 'react-hook-form';
// `Control` is parameterized to match the parent's `useForm<PropertyFormValues, any, TFieldValues>`
// generic signature so this component slots in without forcing the parent
// to widen its Control type. The body only reads `field.value` / writes
// `field.onChange`, both of which exist on any Control shape.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyPropertyFormControl = Control<PropertyFormValues, any, any>;
interface PricingSectionProps {
    control: AnyPropertyFormControl;
    /**
     * `'create'` hides the `minPrice` / `maxPrice` fields — those bounds
     * only matter after a property is live and the operator has rate data
     * to anchor against. Always visible on `'edit'` so the operator can
     * tighten the range as the market prices stabilize. Mirrors the BE
     * schema relaxation (Feature 6 plan) — `minPrice` / `maxPrice` are
     * optional on the data schema.
     */
    mode?: 'create' | 'edit';
}
/**
 * Stateless — three price inputs under `settings.priceSettings` plus an
 * optional `roomConfig` block (rooms, adult occupancy, child occupancy).
 *
 * Wrapped in two Card surfaces so each block reads as its own step on
 * Linen, separated by Sage Mist (per the design system). The occupancy
 * CardContent uses `sm:grid-cols-2 lg:grid-cols-3` so three fields lay
 * out side-by-side on large viewports and stack gracefully on small
 * ones — section-level copy lives in the CardDescription slot under
 * each CardTitle, which keeps grid rows aligned regardless of locale
 * string length.
 *
 * `defaultPrice` is read-only on edit: the rates-page already owns the
 * per-day inventory pricing, and silently broadcasting a new default into
 * ARI without an explicit operator action risks stomping on confirmed
 * channel-manager reservations. Operators land here from the rates
 * page's "Manage property" link, so a deep-link back is included in the
 * help copy.
 */
export function PricingSection({ control, mode = 'edit' }: PricingSectionProps) {
    throw new Error("public-skeleton: not implemented");
}

'use client';
import { FormLabel } from '@/components/ui/form';
import { cn } from '@/lib/utils';
interface RequiredFormLabelProps {
    /** Translation key text — rendered as the label content. */
    children: React.ReactNode;
    /** When true, appends a red asterisk to mark the field as required. */
    required?: boolean;
    /** Optional className passthrough for layout overrides. */
    className?: string;
}
/**
 * Drop-in replacement for `<FormLabel>` that renders a red `*` after the
 * label text when `required` is true. Used across the property creation
 * form to surface which fields are non-optional in the Zod schema
 * (see `propertyFormSchema.ts`).
 *
 * Markup matches shadcn/ui's `<FormLabel>` so existing styles / a11y
 * attributes carry over — the asterisk is wrapped in a `<span>` marked
 * `aria-hidden` so screen readers don't announce "star" alongside the
 * label text. The visual cue is reinforced by the existing
 * `<FormMessage>` error rendered below each field.
 */
export function RequiredFormLabel({ children, required = false, className }: RequiredFormLabelProps) {
    throw new Error("public-skeleton: not implemented");
}

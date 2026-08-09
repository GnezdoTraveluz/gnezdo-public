'use client';
import { cn } from '@/lib/utils';
import type { LabelHTMLAttributes } from 'react';
type RequiredLabelProps = LabelHTMLAttributes<HTMLLabelElement> & {
    /** When true, appends a red asterisk after the label text. */
    required?: boolean;
};
/**
 * Drop-in replacement for the raw `<label>` used across the auth forms
 * (sign-up / sign-in / forgot-password). Renders a red `*` after the
 * label text when `required` is true so the asterisk is sourced from
 * the component, not from a hardcoded character in the locale string.
 *
 * The asterisk span is marked `aria-hidden` so screen readers don't
 * announce "star" alongside the label. Visual cue is paired with the
 * existing inline error rendering (see `LocalFormMessage`) for a
 * complete required-field affordance.
 *
 * Sibling to `containers/properties/components/form/RequiredFormLabel`
 * (which wraps shadcn's `<FormLabel>`). Kept container-local per the
 * project's "default to container" rule — promote to
 * `components/custom/` if a third consumer appears.
 */
export function RequiredLabel({ required = false, className, children, ...rest }: RequiredLabelProps) {
    throw new Error("public-skeleton: not implemented");
}

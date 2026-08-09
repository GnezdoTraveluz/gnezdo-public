'use client';
import { useTranslations } from 'next-intl';
import { useFormContext } from 'react-hook-form';
import { cn } from '@/lib/utils';
interface LocalFormMessageProps {
    /** Field name to look up the error under. */
    name: string;
    className?: string;
}
/**
 * shadcn-compatible form-message slot that translates the error key
 * emitted by the zod schema (e.g. `'auth.validation_email'`) via i18n.
 *
 * Use in place of `<FormMessage />` when the schema's error messages
 * are i18n keys rather than already-translated strings.
 */
export function LocalFormMessage({ name, className }: LocalFormMessageProps) {
    throw new Error("public-skeleton: not implemented");
}

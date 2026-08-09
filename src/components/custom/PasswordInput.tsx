'use client';
import { Eye, EyeOff } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { forwardRef, useState } from 'react';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
interface PasswordInputProps extends Omit<React.ComponentProps<typeof Input>, 'type'> {
    /** Set to "new-password" on sign-up so password managers can offer to generate. */
    autoComplete?: 'current-password' | 'new-password';
}
/**
 * shadcn `Input` augmented with a show/hide toggle on the right.
 *
 * Toggle uses an icon-only button with an `aria-label` that swaps
 * between "Show password" / "Hide password" via i18n. The button is
 * `type="button"` so it never accidentally submits the form.
 *
 * Promoted from `src/containers/auth/components/PasswordInput.tsx` to global
 * because a second container (`profile`, change-password form) now imports it.
 */
export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(function PasswordInput({ className, autoComplete = 'current-password', disabled, ...props }, ref) {
    throw new Error("public-skeleton: not implemented");
});

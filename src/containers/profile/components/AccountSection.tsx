'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, LogOut, Loader2 } from 'lucide-react';
import * as React from 'react';
import { useForm } from 'react-hook-form';
import { LogoutConfirmDialog } from '@/components/custom/LogoutConfirmDialog';
import { PasswordInput } from '@/components/custom/PasswordInput';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useProfileTranslations } from '@/hooks/useTranslations';
import { cn } from '@/lib/utils';
import { signOut } from '@/services/signOut';
import { useChangePassword } from '../hooks/useChangePassword';
import { makeChangePasswordSchema, type ChangePasswordFormValues } from '../schemas/changePasswordSchema';
import { SectionCard } from './SectionCard';
import type { User } from '@/api/users/types';
interface AccountSectionProps {
    user: User;
}
/**
 * Read-only account card + single sign-out control.
 *
 * Role, company and account id are intentionally not editable from this
 * page — those are admin-only fields per the backend contract. We display
 * them as chips so the operator always knows the role and tenant they're
 * operating under.
 *
 * Sign-out goes through the existing `signOut()` server action (clears
 * `currentUser`, `jwt`, `companyData`, `balance` cookies then redirects
 * to `/auth/login`). We use a `window.confirm` gate to prevent fat-finger
 * sign-outs; for v1 this is fine — if sign-out becomes a high-stakes flow
 * we can swap in a shadcn `AlertDialog` later.
 *
 * Delete-account is out of scope until a backend endpoint exists; we show
 * a single muted placeholder line so users know it's coming, but never
 * render a button that pretends to delete.
 */
export function AccountSection({ user }: AccountSectionProps) {
    throw new Error("public-skeleton: not implemented");
}
function FieldRow({ label, children }: {
    label: React.ReactNode;
    children: React.ReactNode;
}) {
    throw new Error("public-skeleton: not implemented");
}
function prettifyRole(role: string): string {
    throw new Error("public-skeleton: not implemented");
}

'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, Loader2, Lock } from 'lucide-react';
import * as React from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { updateCurrentUser } from '@/api/users/updateCurrentUser';
import { DEFAULT_COUNTRY, PhoneInput, fromE164OrFallback, toBareDigits } from '@/components/custom/PhoneInput';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useProfileTranslations } from '@/hooks/useTranslations';
import { cn } from '@/lib/utils';
import { refreshCurrentUserCookie } from '@/services/refreshCurrentUserCookie';
import { personalFormSchema, type PersonalFormValues } from '../schemas/personalFormSchema';
import { SectionCard } from './SectionCard';
import type { User } from '@/api/users/types';
import type { UserData } from '@/containers/auth/types';
interface PersonalSectionProps {
    user: User;
    currentUser: UserData;
}
/**
 * Personal-info editor for /profile.
 *
 * State model — kept intentionally small:
 *   - `isSaving` (local React state): true while the PATCH / cookie refresh
 *     is in flight. Disables inputs and the Save button.
 *   - `form.formState.isDirty` (RHF): the source of truth for whether the
 *     user has unsaved edits. RHF keeps this reactive — the Save button
 *     enables/disables directly off it, no manual watch effect required.
 *
 * After a successful submit we call `form.reset(values)` to clear the dirty
 * flag (so the button disables itself). The cookie was just rewritten by
 * `refreshCurrentUserCookie`, so the next natural navigation will pick up
 * the new values; we intentionally do NOT call `router.refresh()` here
 * because in dev it has been observed to interfere with the route
 * resolution in edge cases. The /profile page is `force-dynamic` so any
 * subsequent page render will re-read the cookie anyway.
 *
 * Field-level errors render via shadcn `FormMessage` below each input;
 * submit-time errors aggregate into a single toast (mirrors
 * PropertyFormContainer's pattern at lines 716-730).
 */
export function PersonalSection({ user, currentUser }: PersonalSectionProps) {
    throw new Error("public-skeleton: not implemented");
}
function StatusPill({ dirty, saving }: {
    dirty: boolean;
    saving: boolean;
}) {
    throw new Error("public-skeleton: not implemented");
}

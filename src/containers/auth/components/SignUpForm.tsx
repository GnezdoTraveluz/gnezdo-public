'use client';
import { AlertCircle, Loader2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { type FormEvent } from 'react';
import { PasswordInput } from '@/components/custom/PasswordInput';
import { DEFAULT_COUNTRY, PhoneInput, fromE164OrFallback, toBareDigits } from '@/components/custom/PhoneInput';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { appRoutes } from '@/config/appRoutes';
import { AuthFooterLink } from '@/containers/auth/components/AuthFooterLink';
import { AuthOrDivider } from '@/containers/auth/components/AuthOrDivider';
import { RequiredLabel } from '@/containers/auth/components/RequiredLabel';
import { SocialAuthButton } from '@/containers/auth/components/SocialAuthButton';
import { useRegister } from '@/containers/auth/hooks/useRegister';
/**
 * Presentation for /sign-up. Seven fields in the order the schema
 * declares them: First Name → Last Name → Company Name → Phone Number →
 * Email → Password → Confirm Password, then submit + Google + footer.
 *
 * The first five fields are driven from `useRegister().data`.
 * Confirm-password state lives in the hook (not here) so a live
 * `useEffect` can compare it to `data.password` and write the
 * mismatch error to the shared `errors.byField` channel — every
 * field on this form uses the same plumbing.
 */
export const SignUpForm: React.FC = () => {
    throw new Error("public-skeleton: not implemented");
};

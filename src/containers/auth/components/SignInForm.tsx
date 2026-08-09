'use client';
import { AlertCircle, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { type FormEvent } from 'react';
import { PasswordInput } from '@/components/custom/PasswordInput';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { appRoutes } from '@/config/appRoutes';
import { AuthFooterLink } from '@/containers/auth/components/AuthFooterLink';
import { AuthOrDivider } from '@/containers/auth/components/AuthOrDivider';
import { SocialAuthButton } from '@/containers/auth/components/SocialAuthButton';
import { useLogin } from '@/containers/auth/hooks/useLogin';
/**
 * Presentation for /sign-in. Owns nothing — reads everything from
 * `useLogin`. The form fields, submit button, Google button, the
 * inline "Forgot password?" trigger, and the footer link to /sign-up
 * all live here.
 */
export const SignInForm: React.FC = () => {
    throw new Error("public-skeleton: not implemented");
};

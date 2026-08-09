'use client';
import { AlertCircle, Check, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { appRoutes } from '@/config/appRoutes';
import { AuthFooterLink } from '@/containers/auth/components/AuthFooterLink';
import { useForgotPassword } from '@/containers/auth/hooks/useForgotPassword';
/**
 * Presentation for /auth/forgot-password. Single email field,
 * single CTA, hospitality-true tone. On success the form swaps
 * to a confirmation card with "Send again" + "Back to sign in".
 *
 * Reuses the `errors.byField` + `clearFieldError` contract that
 * every other auth form uses, so screen-reader plumbing is
 * identical to sign-in / sign-up.
 */
export const ForgotPasswordForm: React.FC = () => {
    throw new Error("public-skeleton: not implemented");
};

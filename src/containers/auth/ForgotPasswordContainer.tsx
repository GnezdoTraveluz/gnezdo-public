'use client';
import { useTranslations } from 'next-intl';
import { AuthFormPanel } from '@/containers/auth/components/AuthFormPanel';
import { AuthShell } from '@/containers/auth/components/AuthShell';
import { ForgotPasswordForm } from '@/containers/auth/components/ForgotPasswordForm';
// TODO: Replace with brand photography per tasks/BRAND_PHOTO_BRIEF.md (sign-in spec).
// Forgot-password shares the "returning user, needs help" emotional register
// with sign-in, so the same photo (or a sibling shot from the same shoot) works.
// Current is Unsplash stock — flagged by the round-1 critique as generic.
const FORGOT_PASSWORD_IMAGE_URL = 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1600&q=80';
/**
 * Container for /auth/forgot-password.
 *
 * Single-focus page: image (left, sign-in register — "you've been here
 * before, we know you") + form (right). The image panel carries the
 * hospitality-true title and one bullet of reassurance; the form holds
 * the email input + CTA + back-to-sign-in link.
 *
 * No `useRedirectIfAuthenticated` here either — middleware bounces
 * signed-in users to /dashboard before this route renders, same as
 * the other auth pages.
 */
export default function ForgotPasswordContainer() {
    throw new Error("public-skeleton: not implemented");
}

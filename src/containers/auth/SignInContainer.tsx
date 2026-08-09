'use client';
import { useTranslations } from 'next-intl';
import { AuthFormPanel } from '@/containers/auth/components/AuthFormPanel';
import { AuthShell } from '@/containers/auth/components/AuthShell';
import { SignInForm } from '@/containers/auth/components/SignInForm';
// TODO: Replace with brand photography per tasks/BRAND_PHOTO_BRIEF.md (sign-in spec).
// Current is Unsplash stock — flagged by the round-1 critique as generic.
const SIGN_IN_IMAGE_URL = 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1600&q=80';
/**
 * Thin container for /sign-in. Owns nothing but composition:
 *   1. Lay out the split image (left) + form (right) shell
 *   2. Pass localized title/subtitle and the image copy down
 *
 * Authenticated users are bounced to /dashboard by the route
 * middleware (see src/middleware.ts) — this container has no
 * client-side redirect path of its own.
 *
 * The actual form behavior lives in `<SignInForm />`.
 */
export default function SignInContainer() {
    throw new Error("public-skeleton: not implemented");
}

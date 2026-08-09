'use client';
import { useTranslations } from 'next-intl';
import { AuthFormPanel } from '@/containers/auth/components/AuthFormPanel';
import { AuthShell } from '@/containers/auth/components/AuthShell';
import { CompleteAuthForm } from '@/containers/auth/components/CompleteAuthForm';
// TODO: Replace with brand photography per tasks/BRAND_PHOTO_BRIEF.md (complete-profile spec).
// Current is Unsplash stock — flagged by the round-1 critique as generic.
const COMPLETE_AUTH_IMAGE_URL = 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1600&q=80';
/**
 * Container for /complete-auth — middleware-gated route for users who
 * authenticated but haven't filled in profile fields yet.
 *
 * No `useRedirectIfAuthenticated` here: by definition, anyone landing
 * on this page is signed in (the middleware bounced them here from
 * another page after checking the cookie).
 */
export default function CompleteAuthContainer() {
    throw new Error("public-skeleton: not implemented");
}

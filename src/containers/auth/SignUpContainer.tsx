'use client';
import { useTranslations } from 'next-intl';
import { AuthFormPanel } from '@/containers/auth/components/AuthFormPanel';
import { AuthShell } from '@/containers/auth/components/AuthShell';
import { SignUpForm } from '@/containers/auth/components/SignUpForm';
// TODO: Replace with brand photography per tasks/BRAND_PHOTO_BRIEF.md (sign-up spec).
// Current is Unsplash stock — flagged by the round-1 critique as generic.
const SIGN_UP_IMAGE_URL = 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1600&q=80';
/**
 * Thin container for /sign-up. Mirrors `SignInContainer` with the
 * image on the right so the two pages alternate visual rhythm.
 */
export default function SignUpContainer() {
    throw new Error("public-skeleton: not implemented");
}

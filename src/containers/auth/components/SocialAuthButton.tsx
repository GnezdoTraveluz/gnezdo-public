'use client';
import { Loader2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
interface SocialAuthButtonProps {
    onClick: () => void;
    isSubmitting?: boolean;
    disabled?: boolean;
}
/**
 * "Continue with Google" outline button.
 *
 * Uses an inline SVG for the Google "G" mark (not an emoji — emoji
 * rendering is font-dependent and inconsistent across platforms).
 * `type="button"` prevents the click from submitting the surrounding
 * form's email/password submit handler.
 *
 * When `isSubmitting`, swaps the Google mark for a spinner and shows
 * a localized loading label so the user sees that something is happening
 * during the popup → Feathers round-trip.
 */
export function SocialAuthButton({ onClick, isSubmitting, disabled }: SocialAuthButtonProps) {
    throw new Error("public-skeleton: not implemented");
}
function GoogleMark() {
    throw new Error("public-skeleton: not implemented");
}

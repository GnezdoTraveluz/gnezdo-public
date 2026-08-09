'use client';
import * as React from 'react';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { useTranslations } from '@/hooks/useTranslations';
import { cn } from '@/lib/utils';
interface LogoutConfirmDialogProps {
    /**
     * The element that opens the dialog when clicked. Rendered as the
     * `AlertDialogTrigger asChild` — preserves the caller's styling
     * (button vs dropdown item) while wiring the open-state.
     */
    trigger: React.ReactNode;
    /**
     * Async callback fired when the user confirms. Wrap your `signOut()`
     * call here. The dialog closes automatically on confirm.
     */
    onConfirm: () => void | Promise<void>;
    /**
     * Disable the trigger + open state (e.g. while a sign-out request is
     * in flight). Confirmation action is also disabled.
     */
    disabled?: boolean;
    /**
     * Optional className for the dialog content — used by callers to
     * tweak positioning when the trigger lives in a constrained surface
     * (e.g. inside a Radix `DropdownMenu`).
     */
    contentClassName?: string;
}
/**
 * Confirmation modal shown before a destructive sign-out. Used by:
 *
 *   - `src/components/nav-user.tsx` — the sidebar footer's avatar dropdown
 *     (desktop / tablet primary entry; `isMobile === true` still triggers
 *     the dialog, the layout just changes which trigger is visible).
 *   - `src/containers/profile/components/AccountSection.tsx` — the inline
 *     "Sign out" button on the profile page (mobile-only — hidden `md+`
 *     so the desktop sidebar owns the action).
 *
 * Sharing the dialog keeps the warning copy + button hierarchy identical
 * across surfaces, so the user sees the same confirm regardless of where
 * they tapped sign out.
 */
export function LogoutConfirmDialog({ trigger, onConfirm, disabled, contentClassName }: LogoutConfirmDialogProps) {
    throw new Error("public-skeleton: not implemented");
}

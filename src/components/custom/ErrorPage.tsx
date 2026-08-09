'use client';
import { Copy, Loader2, Mail } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { getPublicEnv } from '@/config/environment';
const MAX_ATTEMPTS = 3;
// Generous ceiling for a single retry attempt. Covers a slow BE (the
// channex / OTA round-trip can be 2-3s on a cold pod) without leaving
// the user staring at a stuck spinner. If the boundary resets before
// this fires, the cleanup effect cancels the timer (see below).
const RETRY_FALLBACK_MS = 5000;
interface ErrorPageProps {
    status: '404' | '500' | '401' | '403' | 'global' | 'offline';
    heroNode: React.ReactNode;
    titleKey: string;
    descriptionKey: string;
    primaryCta?: {
        key?: string;
        label?: string;
        href?: string;
        onClick?: () => void;
    };
    secondaryCta?: {
        key?: string;
        label?: string;
        href?: string;
        onClick?: () => void;
    };
    onRetry?: () => void;
    reset?: () => void;
    contactEmail?: string;
    showAttemptCounter?: boolean;
    /** Optional: explicit currentUser (only used for the operator Session row). */
    currentUser?: {
        _id?: string;
        role?: string;
    };
    /** Optional: explicit locale to render Session.locale. Falls back to `useTranslations` provider. */
    locale?: string;
}
/**
 * Shared error surface. Renders a hero atom + big numerical code on the
 * upper row, the heading + description below, an operator details grid
 * (status / route / time / session), CTAs, and a `support@example.com`
 * mailto. All four Next.js error surfaces + the new 401/403/500/offline
 * routes mount this with status-specific copy.
 *
 * Retry semantics: when either `onRetry` or `reset` is supplied, the
 * primary CTA shows "Retry" and increments an attempts counter on each
 * click. After 3 failed attempts the CTAs swap to "Reload page" +
 * "Contact support" (mailto) — the assumption is that 3 failed
 * recovery attempts indicates a problem retry alone won't fix.
 *
 * Visual feedback: while a retry is in flight, the button disables and
 * shows an inline spinner + "Retrying…" label. The corner toast stays
 * visible until the boundary either unmounts (success — cleanup effect
 * dismisses it) or `RETRY_FALLBACK_MS` elapses with the error still on
 * screen (failure — we surface a clear "Retry failed" toast). The
 * previous hard-coded 1.5s dismiss fired before slow-BE retries could
 * resolve, making the click feel like it did nothing.
 */
export function ErrorPage({ status, heroNode, titleKey, descriptionKey, primaryCta, secondaryCta, onRetry, reset, contactEmail = 'support@example.com', showAttemptCounter = true, currentUser, locale }: ErrorPageProps) {
    throw new Error("public-skeleton: not implemented");
}

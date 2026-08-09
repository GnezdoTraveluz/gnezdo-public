'use client';
import { AlertCircle, BarChart3, Loader2, type LucideIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
interface EmptyStateProps {
    /** Visual treatment: "no-data" for empty results, "error" for failed loads. */
    variant?: 'no-data' | 'error';
    /** Override the default title. */
    title?: string;
    /** Override the default description line. */
    description?: string;
    /**
     * Optional CTA. For "Try a different period" or "Retry". When `pending`
     * is true, the button shows a spinner + "Retrying…" label and is
     * disabled to prevent double-clicks.
     */
    action?: {
        label: string;
        onClick: () => void;
        pending?: boolean;
    } | null;
    /** Optional icon override. Defaults: BarChart3 (no-data), AlertCircle (error). */
    icon?: LucideIcon;
    /** Render-time height for the container. Matches chart heights so layout doesn't jump. */
    minHeight?: number;
    className?: string;
    /** Optional translation namespace override. Defaults to `dashboard`. */
    namespace?: 'dashboard' | 'reports';
}
/**
 * Promoted from `src/containers/dashboard/components/EmptyState.tsx`
 * (CLAUDE.md 2-container rule — used by `containers/dashboard/*` and
 * `containers/reports/*`).
 *
 * Empty / error state used by all dashboard + reports chart widgets.
 * Status-coded: error variant uses destructive ink.
 */
export function EmptyState({ variant = 'no-data', title, description, action, icon, minHeight = 200, className, namespace = 'dashboard' }: EmptyStateProps) {
    throw new Error("public-skeleton: not implemented");
}

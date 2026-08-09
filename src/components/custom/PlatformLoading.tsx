'use client';
import { useTranslations } from 'next-intl';
import { LoadingNestAtom } from '@/components/custom/ErrorPageAtoms';
import { Logo } from '@/components/custom/Logo';
interface PlatformLoadingProps {
    titleKey?: string;
    descriptionKey?: string;
    showLogo?: boolean;
}
/**
 * Brand-neutral loading surface. Renders the nest atom + heading +
 * description. Used by the app-router loading boundary and any surface
 * that needs a branded pause state without the full error-page chrome
 * (operator grid, retry CTAs, mailto).
 *
 * The atom itself only animates three small rim dots — easy to miss.
 * Wrapping it in `motion-safe:animate-pulse` makes the WHOLE mark
 * fade in/out so the loading state reads as clearly in-progress even
 * for users who notice nothing finer than the central silhouette.
 * The per-dot pulse is still visible underneath as a staggered detail.
 *
 * Layout uses explicit vertical spacing per row instead of `gap` so
 * the Logo (raster <img>) and the atom (block-level <svg>) can't
 * collapse onto the same cross-axis line if Tailwind gap utilities
 * fail to resolve on the segment boundary.
 */
export function PlatformLoading({ titleKey = 'title', descriptionKey = 'description', showLogo = false }: PlatformLoadingProps) {
    throw new Error("public-skeleton: not implemented");
}

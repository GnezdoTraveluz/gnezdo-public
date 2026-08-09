'use client';
import { useProfileTranslations } from '@/hooks/useTranslations';
import { cn } from '@/lib/utils';
import type { ProfileSectionDescriptor } from '../types';
interface ProfileSectionNavProps {
    sections: readonly ProfileSectionDescriptor[];
    /**
     * Currently visible section, driven by IntersectionObserver in the parent
     * (sticky "active" pill mirrors the section the user is reading). When
     * `undefined`, no pill is highlighted (e.g. before scroll lands on any
     * section card).
     */
    activeId?: string;
}
/**
 * Two-mode section navigation for /profile:
 *
 *   - `lg+` (≥1024px): sticky left rail of vertical anchor links. The
 *     active link carries a 2px Forest Floor left stripe + Fern tint —
 *     the only allowed side-stripe in the system, scoped to nav items
 *     per DESIGN.md.
 *   - `md and below` (<1024px): sticky horizontal chip-row at the top
 *     of the page; click jumps to the section hash.
 *
 * The component is presentational — clicking a link simply follows the
 * hash anchor (no JS scroll logic). Browsers handle smooth scrolling via
 * `scroll-mt-24` on each SectionCard.
 */
export function ProfileSectionNav({ sections, activeId }: ProfileSectionNavProps) {
    throw new Error("public-skeleton: not implemented");
}

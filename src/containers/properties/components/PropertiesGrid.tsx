'use client';
import type { ReactNode } from 'react';
interface PropertiesGridProps {
    children: ReactNode;
}
/**
 * Stateless — responsive grid wrapper for property cards.
 *
 * Breakpoints: 1 col (<sm) → 2 col (sm, ≥640px) → 3 col (lg, ≥1024px) →
 * 4 col (xl, ≥1280px). Three columns kick in at lg so tablet/early-desktop
 * doesn't waste viewport space; four columns only land at xl once the main
 * column (after sidebar + horizontal page padding) clears ~960px so each
 * card still has at least ~240px to breathe.
 *
 * No horizontal scrollbar — clipped selectors inside an `overflow: scroll`
 * parent can be silently cropped (per skill rule on dropdowns). Cards
 * are full children of the grid; cards that need internal scroll own
 * their own scroll.
 */
export function PropertiesGrid({ children }: PropertiesGridProps) {
    throw new Error("public-skeleton: not implemented");
}

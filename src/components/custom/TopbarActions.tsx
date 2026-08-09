'use client';
import { MoreHorizontal } from 'lucide-react';
import { CurrencySwitcher } from '@/components/currency-switcher';
import { LocaleSwitcher } from '@/components/locale-switcher';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import type { CurrencyType } from '@/types';
/**
 * Topbar trailing actions: currency + locale switchers.
 *
 * - Mobile (<768px): collapsed into a single `⋯` overflow dropdown so
 *   the 375px topbar reads as `[☰] [breadcrumb] [⋯]` without competing
 *   for horizontal space.
 * - Desktop (>=768px): inline `CurrencySwitcher` + `LocaleSwitcher`
 *   rendered side-by-side, matching the previous behaviour.
 *
 * Both branches render at the same time and CSS picks the visible one
 * (`md:hidden` on the DropdownMenu, `hidden md:flex` on the inline
 * strip). This keeps the server output and the first client render
 * byte-identical, so no hydration mismatch AND no "desktop-then-mobile
 * flash" on phones — the `useIsMobile` hook is no longer consulted for
 * structural branching, so its value flipping from `false` to `true`
 * after mount has no visible effect on this component.
 *
 * Locale stays reachable on every breakpoint (Impeccable rule: locale
 * switcher always visible somewhere) — never hidden behind the profile
 * menu.
 */
export function TopbarActions({ currency }: {
    currency: CurrencyType;
}) {
    throw new Error("public-skeleton: not implemented");
}

'use client';
import { Check, ChevronDown } from 'lucide-react';
import { useLocale } from 'next-intl';
import { useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { localeNames, type Locale } from '@/i18n/config';
import { usePathname, useRouter } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { cn } from '@/lib/utils';
/**
 * Trilingual picker for the auth pages. Renders as a shadcn dropdown
 * menu — a compact trigger showing the current locale opens a small
 * menu with all three options.
 *
 * Selection routes the user to the same pathname under the new locale
 * via `next-intl`'s locale-aware `useRouter`. The router navigation is
 * wrapped in `useTransition` so we can show a pending state while the
 * new segment loads and keep the previously-active item visible until
 * the new locale is committed.
 *
 * `role="menu"` and the native-language names on each item keep the
 * picker accessible to screen readers — the trigger's `aria-label`
 * matches the language so VoiceOver doesn't read the wrong thing.
 */
export function LocaleSwitcher() {
    throw new Error("public-skeleton: not implemented");
}

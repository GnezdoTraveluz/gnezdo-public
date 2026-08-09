'use client';
import * as React from 'react';
import { CurrencySwitcher } from '@/components/currency-switcher';
import { LocaleSwitcher } from '@/components/locale-switcher';
import { useProfileTranslations } from '@/hooks/useTranslations';
import { cn } from '@/lib/utils';
import { SectionCard } from './SectionCard';
import type { CurrencyType } from '@/types';
interface PreferencesSectionProps {
    initialCurrency: CurrencyType;
}
/**
 * Regional / language preferences for /profile.
 *
 * Two controls — language and display currency — each rendered inside its
 * own labeled sub-block with a quiet hint line explaining what the choice
 * affects. Both pickers already exist (`LocaleSwitcher`, `CurrencySwitcher`)
 * and are dropped in as-is — they handle their own persistence (URL via
 * next-intl router for locale, cookie via `useCurrencyRefresh` for
 * currency), so this section is purely presentational.
 *
 * No section-scoped Save button: changes commit instantly, matching the
 * Linear / Notion preference UX.
 */
export function PreferencesSection({ initialCurrency }: PreferencesSectionProps) {
    throw new Error("public-skeleton: not implemented");
}
function PreferenceRow({ label, hint, children }: {
    label: React.ReactNode;
    hint?: React.ReactNode;
    children: React.ReactNode;
}) {
    throw new Error("public-skeleton: not implemented");
}

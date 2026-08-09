'use client';
import { Check, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { useCurrencyRefresh } from '@/hooks/useCurrencyRefresh';
import { cn } from '@/lib/utils';
import { Currency, type CurrencyType } from '@/types';
const currencyNames: Record<CurrencyType, string> = {
    [Currency.USD]: 'US Dollar',
    [Currency.UZS]: 'Uzbek Som',
    [Currency.RUB]: 'Russian Ruble',
    [Currency.EUR]: 'Euro',
    [Currency.GBP]: 'British Pound'
};
const currencies = Object.values(Currency);
/**
 * Compact dropdown for picking the display currency, mirroring
 * `LocaleSwitcher`'s shape. Currency is cookie-based rather than part of
 * the URL, so selecting an option delegates to `useCurrencyRefresh`, which
 * writes the `currency` cookie via the `setCurrencyCookie` server action
 * and then triggers `router.refresh()` inside `startTransition` so server
 * components re-read the cookie and re-fetch with the new currency. The
 * pending state is exposed to descendants via the context for skeleton UIs.
 */
export function CurrencySwitcher({ current }: {
    current: CurrencyType;
}) {
    throw new Error("public-skeleton: not implemented");
}

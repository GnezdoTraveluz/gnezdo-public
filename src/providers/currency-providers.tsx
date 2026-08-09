'use client';
import { CurrencyRefreshProvider } from '@/hooks/useCurrencyRefresh';
import { FxRatesProvider } from '@/hooks/useFxRates';
import type { ReactNode } from 'react';
/**
 * Client-side provider stack for the authenticated `(home)` shell. Wraps
 * every page below `src/app/[locale]/(home)/layout.tsx` so descendants can:
 * - trigger a SSR currency refresh and observe the pending state
 *   (`useCurrencyRefresh`)
 * - convert amounts between currencies client-side using cached FX rates
 *   (`useFxRates`)
 */
export function CurrencyProviders({ children }: {
    children: ReactNode;
}) {
    throw new Error("public-skeleton: not implemented");
}

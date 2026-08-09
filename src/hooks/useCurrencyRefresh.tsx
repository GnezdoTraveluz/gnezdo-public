'use client';
import { useRouter } from 'next/navigation';
import { createContext, useCallback, useContext, useMemo, useTransition, type ReactNode } from 'react';
import { setCurrencyCookie } from '@/services/setCurrencyCookie';
import { type CurrencyType } from '@/types';
interface CurrencyRefreshContextValue {
    /**
     * Whether a currency switch (cookie write + router.refresh()) is currently
     * in flight. Consumers should render skeletons while this is true.
     */
    isPending: boolean;
    /**
     * Write the new currency to the cookie and trigger a full SSR refresh so
     * every currency-aware server component re-runs with the new value.
     */
    refresh: (next: CurrencyType) => Promise<void>;
}
const CurrencyRefreshContext = createContext<CurrencyRefreshContextValue | null>(null);
interface CurrencyRefreshProviderProps {
    children: ReactNode;
    /**
     * Minimum visible time for the pending state — prevents skeleton flicker on
     * very fast roundtrips. Defaults to 120ms.
     */
    minPendingMs?: number;
}
export function CurrencyRefreshProvider({ children, minPendingMs = 120 }: CurrencyRefreshProviderProps) {
    throw new Error("public-skeleton: not implemented");
}
export function useCurrencyRefresh(): CurrencyRefreshContextValue {
    throw new Error("public-skeleton: not implemented");
}

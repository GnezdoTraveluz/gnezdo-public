'use client';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { getFxRates, type FxRates } from '@/api/dashboard/getFxRates';
import { convertAmount } from '@/containers/dashboard/utils/fmtMoney';
interface FxRatesContextValue {
    /** `ratesToUzs` table — see `getFxRates`. */
    rates: FxRates;
    /** True until the first fetch resolves (or falls back). */
    isLoading: boolean;
    /**
     * Convert `amount` from `from` currency to `to` currency using the cached
     * rates. Identity if `from === to` or rates are missing. Pure function of
     * `rates` — re-runs on every render but cheap (no allocations beyond
     * `convertAmount`).
     */
    convert: (amount: number, from: string, to: string) => number;
}
const EMPTY_RATES: FxRates = { UZS: 1 };
const FxRatesContext = createContext<FxRatesContextValue | null>(null);
export function FxRatesProvider({ children }: {
    children: ReactNode;
}) {
    throw new Error("public-skeleton: not implemented");
}
export function useFxRates(): FxRatesContextValue {
    throw new Error("public-skeleton: not implemented");
}

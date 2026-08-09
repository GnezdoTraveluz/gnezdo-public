'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { apiServices } from '../services';
/**
 * `ratesToUzs` shape — number of "to-units" per 1 unit of the keyed currency.
 * E.g. `{ USD: 12739, UZS: 1, RUB: 142, EUR: 13800, GBP: 16100 }`.
 *
 * `convertAmount` in `fmtMoney.ts` uses the same shape.
 */
export type FxRates = Record<string, number>;
const FALLBACK_RATES: FxRates = {
    UZS: 1,
    USD: 12739,
    RUB: 142,
    EUR: 13800,
    GBP: 16100
};
/**
 * Fetch the FX-rate table used by analytics conversion.
 *
 * Tries the analytics service's `fx-rates` widget first (returns the backend
 * `getRatesMap`). If the endpoint is unavailable (older backend, network
 * blip), falls back to a hardcoded approximate table so the UI keeps
 * rendering — `convertAmount` will produce sensible round numbers but not
 * live-market rates. Logged once per call so the fallback is visible.
 *
 * TODO: when gnezdo-back exposes `getRatesMap` via a public Feathers
 * service, drop the fallback and let the action fail loudly if the call
 * throws.
 */
export const getFxRates = async (): Promise<FxRates> => {
    throw new Error("public-skeleton: not implemented");
};

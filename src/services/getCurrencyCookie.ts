'use server';
import { cookies } from 'next/headers';
import { Currency, type CurrencyType } from '@/types';
export const getCurrencyCookie = async (): Promise<CurrencyType> => {
    throw new Error("public-skeleton: not implemented");
};

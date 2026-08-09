'use server';
import { cookies } from 'next/headers';
import type { CookieConsent } from './setCookieConsent';
export const getCookieConsent = async (): Promise<CookieConsent | undefined> => {
    throw new Error("public-skeleton: not implemented");
};

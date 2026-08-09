'use server';
import { cookies } from 'next/headers';
export type CookieConsent = {
    necessary: true;
    analytics: boolean;
    updatedAt: string;
};
export const setCookieConsent = async (consent: CookieConsent) => {
    throw new Error("public-skeleton: not implemented");
};

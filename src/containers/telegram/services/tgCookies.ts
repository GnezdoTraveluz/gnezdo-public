'use server';
import { cookies } from 'next/headers';
import { TG_COOKIE_MAX_AGE_SECONDS, TG_CURRENT_USER_COOKIE, TG_JWT_COOKIE, type TelegramUserCookie } from './tgCookieNames';
export type { TelegramUserCookie } from './tgCookieNames';
export async function writeTelegramCookies(input: {
    jwt: string;
    currentUser: TelegramUserCookie;
}): Promise<void> {
    throw new Error("public-skeleton: not implemented");
}
export async function clearTelegramCookies(): Promise<void> {
    throw new Error("public-skeleton: not implemented");
}

'use server';
import { writeTelegramCookies } from '../services/tgCookies';
import type { TelegramUserCookie } from '../services/tgCookieNames';
export async function establishTelegramCookies(input: {
    jwt: string;
    currentUser: TelegramUserCookie;
}): Promise<void> {
    throw new Error("public-skeleton: not implemented");
}

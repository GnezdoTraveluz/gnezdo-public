'use server';
import { cookies } from 'next/headers';
import { TG_CURRENT_USER_COOKIE } from '@/containers/telegram/services/tgCookieNames';
import { createFeathersServerClient } from '@/services/feathersServer';
export interface TelegramContactProof {
    telegramId: number;
    username?: string;
    firstName?: string;
    lastName?: string;
    languageCode?: string;
    chatId?: number;
    chatType?: string;
    sharedAt: number;
}
export interface TelegramLinkProofList {
    proofs: TelegramContactProof[];
}
async function getCallerUserId(): Promise<string> {
    throw new Error("public-skeleton: not implemented");
}
export async function pollLinkProof(): Promise<TelegramLinkProofList> {
    throw new Error("public-skeleton: not implemented");
}
export async function linkWithProof(telegramId: number): Promise<void> {
    throw new Error("public-skeleton: not implemented");
}
export async function unlinkTelegramServer(): Promise<void> {
    throw new Error("public-skeleton: not implemented");
}
export async function setNotifyEnabledServer(enabled: boolean): Promise<void> {
    throw new Error("public-skeleton: not implemented");
}

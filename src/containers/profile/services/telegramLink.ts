'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { getCurrentUser } from '@/services/getCurrentUser';
export async function telegramLink(): Promise<{
    url: string;
    token: string;
    expiresAt: string;
}> {
    throw new Error("public-skeleton: not implemented");
}

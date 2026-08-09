'use server';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { appRoutes } from '@/config/appRoutes';
import { TG_CURRENT_USER_COOKIE, TG_JWT_COOKIE } from '@/containers/telegram/services/tgCookieNames';
export const signOut = async (redirectTo?: string) => {
    throw new Error("public-skeleton: not implemented");
};

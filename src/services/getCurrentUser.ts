'use server';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { appRoutes } from '@/config/appRoutes';
import { type CompanyData, type UserData } from '@/containers/auth/types';
import { TG_CURRENT_USER_COOKIE, TG_JWT_COOKIE } from '@/containers/telegram/services/tgCookieNames';
import { verifyJwtToken } from '@/services/verifyJwtToken';
export const getCurrentUser = async (): Promise<UserData | undefined> => {
    throw new Error("public-skeleton: not implemented");
};
export const getCompanyData = async (): Promise<CompanyData | undefined> => {
    throw new Error("public-skeleton: not implemented");
};
export const setCompanyData = async (companyData: CompanyData): Promise<void> => {
    throw new Error("public-skeleton: not implemented");
};
export async function clearAuthAndRedirect(): Promise<never> {
    throw new Error("public-skeleton: not implemented");
}

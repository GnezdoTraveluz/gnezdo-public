'use server';
import { cookies } from 'next/headers';
import { type UserData } from '@/containers/auth/types';
export const setUserDataToCookies = async (userData: UserData) => {
    throw new Error("public-skeleton: not implemented");
};

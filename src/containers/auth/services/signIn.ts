'use server';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { appRoutes } from '@/config/appRoutes';
import { type UserData } from '@/containers/auth/types';
import { toCanonicalRole } from '@/lib/rbac/roles';
export async function signIn(data: UserData, returnUrl?: string | null): Promise<void> {
    throw new Error("public-skeleton: not implemented");
}

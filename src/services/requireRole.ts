import 'server-only';
import { redirect } from 'next/navigation';
import { appRoutes } from '@/config/appRoutes';
import { toCanonicalRole, type Role } from '@/lib/rbac/roles';
import { getCurrentUser } from './getCurrentUser';
export async function requireRole(allowed: Role[], redirectTo?: string): Promise<{
    role: Role;
    feathersId: string;
}> {
    throw new Error("public-skeleton: not implemented");
}

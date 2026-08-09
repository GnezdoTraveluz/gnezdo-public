'use client';
import { isClient, isManager, isSuperadmin, type Role } from '@/lib/rbac/roles';
import { useMe } from './useMe';
export type UserRole = Role;
export function useRole(): Role | null {
    throw new Error("public-skeleton: not implemented");
}
export function useIsSuperadmin(): boolean {
    throw new Error("public-skeleton: not implemented");
}
export function useIsManager(): boolean {
    throw new Error("public-skeleton: not implemented");
}
export function useIsClient(): boolean {
    throw new Error("public-skeleton: not implemented");
}

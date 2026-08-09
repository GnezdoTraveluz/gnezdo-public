'use client';
import { useEffect, useState } from 'react';
import { apiServices } from '@/api/services';
import { type User } from '@/api/users/types';
import feathersClient from '@/services/feathersClient';
export type UsersQuery = {
    role?: string;
    companyId?: string;
};
export type UseUsersResult = {
    data: User[];
    isLoading: boolean;
    error: Error | null;
};
/**
 * Live list of users via feathersclient. Subscribes to real-time events
 * (`created` / `patched` / `removed`) so the view stays in sync without a
 * refetch.
 *
 * Promote to global because: PropertiesUI (owner filter), users container,
 * messages container, reviews container, and the global OwnerSelect all
 * need a user list. Per CLAUDE.md: 5+ consumers → global.
 */
export function useUsers(query?: UsersQuery): UseUsersResult {
    throw new Error("public-skeleton: not implemented");
}

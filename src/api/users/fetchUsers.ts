'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { type FeathersResponse } from '@/types';
import { apiServices } from '../services';
import { type FetchUsersQuery, type User } from './types';
export const fetchUsers = async ({ query }: FetchUsersQuery): Promise<FeathersResponse<User>> => {
    throw new Error("public-skeleton: not implemented");
};

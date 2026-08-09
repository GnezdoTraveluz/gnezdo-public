'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { type FeathersResponse } from '@/types';
import { apiServices } from '../services';
import { type UserGroup, type UserGroupsQuery } from './types';
export const fetchUserGroups = async ({ query }: UserGroupsQuery = {}): Promise<FeathersResponse<UserGroup>> => {
    throw new Error("public-skeleton: not implemented");
};

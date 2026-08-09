'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { apiServices } from '../services';
import { type UserGroup, type UserGroupUpdateInput } from './types';
export const updateUserGroup = async (id: string, data: UserGroupUpdateInput): Promise<UserGroup> => {
    throw new Error("public-skeleton: not implemented");
};

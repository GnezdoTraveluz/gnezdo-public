'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { apiServices } from '../services';
import { type UserGroup, type UserGroupCreateInput } from './types';
export const createUserGroup = async (data: UserGroupCreateInput): Promise<UserGroup> => {
    throw new Error("public-skeleton: not implemented");
};

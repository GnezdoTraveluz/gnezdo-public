'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { apiServices } from '../services';
import { type UserGroup } from './types';
export const deleteUserGroup = async (id: string): Promise<UserGroup> => {
    throw new Error("public-skeleton: not implemented");
};

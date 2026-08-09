'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { apiServices } from '../services';
import { type User } from './types';
export const createUser = async (data: Partial<User>): Promise<User> => {
    throw new Error("public-skeleton: not implemented");
};

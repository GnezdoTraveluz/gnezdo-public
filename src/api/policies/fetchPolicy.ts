'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { apiServices } from '../services';
import { type Policy } from './types';
export const fetchPolicy = async (id: string): Promise<Policy | null> => {
    throw new Error("public-skeleton: not implemented");
};

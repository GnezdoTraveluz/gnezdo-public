'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { apiServices } from '../services';
import { type Tax } from './types';
export const removeTax = async (id: string): Promise<Tax> => {
    throw new Error("public-skeleton: not implemented");
};

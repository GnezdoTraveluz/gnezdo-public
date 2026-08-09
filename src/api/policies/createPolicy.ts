'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { apiServices } from '../services';
import { type Policy, type PolicyCreateData } from './types';
export const createPolicy = async (data: PolicyCreateData): Promise<Policy> => {
    throw new Error("public-skeleton: not implemented");
};

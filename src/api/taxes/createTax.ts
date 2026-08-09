'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { apiServices } from '../services';
import { type Tax, type TaxCreateData } from './types';
export const createTax = async (data: TaxCreateData): Promise<Tax> => {
    throw new Error("public-skeleton: not implemented");
};

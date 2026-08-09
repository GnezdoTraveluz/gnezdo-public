'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { apiServices } from '../services';
import { type Property } from './types';
export const fetchProperty = async (id: string): Promise<Property | null> => {
    throw new Error("public-skeleton: not implemented");
};

'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { apiServices } from '../services';
import { type Property } from './types';
export const updateProperty = async (id: string, data: Partial<Property>): Promise<Property> => {
    throw new Error("public-skeleton: not implemented");
};

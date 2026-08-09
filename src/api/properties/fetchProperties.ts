'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { type FeathersResponse } from '@/types';
import { apiServices } from '../services';
import { type FetchPropertiesQuery, type Property } from './types';
export const fetchProperties = async ({ query }: FetchPropertiesQuery): Promise<FeathersResponse<Property>> => {
    throw new Error("public-skeleton: not implemented");
};

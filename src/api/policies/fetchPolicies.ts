'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { type FeathersResponse } from '@/types';
import { apiServices } from '../services';
import { type FetchPoliciesQuery, type Policy } from './types';
export const fetchPolicies = async ({ query }: FetchPoliciesQuery = {}): Promise<FeathersResponse<Policy>> => {
    throw new Error("public-skeleton: not implemented");
};

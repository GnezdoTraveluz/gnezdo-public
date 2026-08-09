'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { type FeathersResponse } from '@/types';
import { apiServices } from '../services';
import { type ChannexAvailabilityRule, type ChannexListQuery } from './types';
export const fetchChannexAvailabilityRules = async ({ query }: {
    query?: ChannexListQuery;
}): Promise<FeathersResponse<ChannexAvailabilityRule>> => {
    throw new Error("public-skeleton: not implemented");
};

'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { type FeathersResponse } from '@/types';
import { apiServices } from '../services';
import { type ChannexAriListQuery, type ChannexAriOutboxEntry } from './types';
export const fetchChannexAriOutbox = async ({ query }: {
    query?: ChannexAriListQuery;
}): Promise<FeathersResponse<ChannexAriOutboxEntry>> => {
    throw new Error("public-skeleton: not implemented");
};

'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { type FeathersResponse } from '@/types';
import { apiServices } from '../services';
import { type ChannexListQuery, type ChannexPendingSync } from './types';
export const fetchChannexSyncPending = async ({ query }: {
    query?: ChannexListQuery;
}): Promise<FeathersResponse<ChannexPendingSync>> => {
    throw new Error("public-skeleton: not implemented");
};

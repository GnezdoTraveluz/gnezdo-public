'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { type FeathersResponse } from '@/types';
import { apiServices } from '../services';
import { type ChannexMessageThread, type ChannexThreadListQuery } from './types';
export const fetchChannexMessageThreads = async ({ query }: {
    query?: ChannexThreadListQuery;
}): Promise<FeathersResponse<ChannexMessageThread>> => {
    throw new Error("public-skeleton: not implemented");
};

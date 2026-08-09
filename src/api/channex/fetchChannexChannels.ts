'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { type FeathersResponse } from '@/types';
import { apiServices } from '../services';
import { type ChannexChannel, type ChannexListQuery } from './types';
export const fetchChannexChannels = async ({ query }: {
    query?: ChannexListQuery;
}): Promise<FeathersResponse<ChannexChannel>> => {
    throw new Error("public-skeleton: not implemented");
};

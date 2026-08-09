'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { type FeathersResponse } from '@/types';
import { apiServices } from '../services';
import { type ChannexListQuery, type ChannexReview } from './types';
export const fetchChannexReviews = async ({ query }: {
    query?: ChannexListQuery;
}): Promise<FeathersResponse<ChannexReview>> => {
    throw new Error("public-skeleton: not implemented");
};

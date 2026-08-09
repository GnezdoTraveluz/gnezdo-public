'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { type FeathersResponse } from '@/types';
import { apiServices } from '../services';
import { type ChannexAriListQuery, type ChannexAriTask } from './types';
export const fetchChannexAriTasks = async ({ query }: {
    query?: ChannexAriListQuery;
}): Promise<FeathersResponse<ChannexAriTask>> => {
    throw new Error("public-skeleton: not implemented");
};

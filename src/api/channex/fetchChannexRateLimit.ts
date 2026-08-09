'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { apiServices } from '../services';
import { type ChannexRateLimit } from './types';
export const fetchChannexRateLimit = async (): Promise<ChannexRateLimit | null> => {
    throw new Error("public-skeleton: not implemented");
};

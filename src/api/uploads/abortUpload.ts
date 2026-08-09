'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { apiServices } from '../services';
export const abortUpload = async (uploadId: string, key: string): Promise<void> => {
    throw new Error("public-skeleton: not implemented");
};

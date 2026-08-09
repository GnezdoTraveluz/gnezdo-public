'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { apiServices } from '../services';
import { type Upload, type UploadUpdateData } from './types';
export const patchUpload = async (id: string, data: UploadUpdateData): Promise<Upload> => {
    throw new Error("public-skeleton: not implemented");
};

'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { apiServices } from '../services';
import { type Upload, type UploadCompleteData } from './types';
export const updateUpload = async (id: string, data: UploadCompleteData): Promise<Upload> => {
    throw new Error("public-skeleton: not implemented");
};

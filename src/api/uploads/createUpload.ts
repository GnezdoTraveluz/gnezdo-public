'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { apiServices } from '../services';
import { type Upload, type UploadCreateData } from './types';
export const createUpload = async (data: UploadCreateData): Promise<Upload> => {
    throw new Error("public-skeleton: not implemented");
};

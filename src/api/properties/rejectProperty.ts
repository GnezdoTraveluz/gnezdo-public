'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { apiServices } from '../services';
import { type Property } from './types';
/**
 * Manager-only — flips a property from `moderationStatus: 'pending'` to
 * `moderationStatus: 'rejected'`.
 */
export const rejectProperty = async (id: string): Promise<Property> => {
    throw new Error("public-skeleton: not implemented");
};

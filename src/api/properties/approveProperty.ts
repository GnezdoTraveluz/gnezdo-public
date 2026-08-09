'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { apiServices } from '../services';
import { type Property } from './types';
/**
 * Manager-only — flips a property from `moderationStatus: 'pending'` to
 * `moderationStatus: 'approved'`. The server-side `properties.patch` route
 * enforces role gating; the caller must be manager or super-admin.
 */
export const approveProperty = async (id: string): Promise<Property> => {
    throw new Error("public-skeleton: not implemented");
};

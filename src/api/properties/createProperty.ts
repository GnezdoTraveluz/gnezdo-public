'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { apiServices } from '../services';
import { type Property } from './types';
/**
 * Create a property. Backend's `propertiesDataResolver` (`propertiesDataResolver:138-146`)
 * auto-stamps `ownerId` to the caller's `_id` when missing — so for `client`
 * creates we intentionally omit `ownerId` from `data`. Manager/superadmin
 * callers MUST supply an `ownerId` (validation enforced in
 * `PropertyFormContainer.onSubmit`).
 */
export const createProperty = async (data: Partial<Property>): Promise<Property> => {
    throw new Error("public-skeleton: not implemented");
};

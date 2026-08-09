'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { apiServices } from '../services';
import { type Policy, type PolicyUpdateData } from './types';
/**
 * Patches an existing policy in place. Used by the property form's edit-mode
 * flow when the user reopens `PolicyDrawer` against an attached policy and
 * saves — the server returns the updated policy so the container can keep
 * its `existingPolicy` state in sync.
 */
export const updatePolicy = async (id: string, data: PolicyUpdateData): Promise<Policy> => {
    throw new Error("public-skeleton: not implemented");
};

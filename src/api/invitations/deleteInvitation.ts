'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { apiServices } from '../services';
import { type Invitation } from './types';
export const deleteInvitation = async (id: string): Promise<Invitation> => {
    throw new Error("public-skeleton: not implemented");
};

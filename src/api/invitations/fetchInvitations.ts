'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { type FeathersResponse } from '@/types';
import { apiServices } from '../services';
import { type Invitation, type InvitationsQuery } from './types';
export const fetchInvitations = async ({ query }: InvitationsQuery = {}): Promise<FeathersResponse<Invitation>> => {
    throw new Error("public-skeleton: not implemented");
};

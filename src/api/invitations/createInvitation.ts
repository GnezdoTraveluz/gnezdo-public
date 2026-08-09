'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { apiServices } from '../services';
import { type Invitation, type InvitationCreateInput, type InvitationCreateResult } from './types';
/**
 * Backend `after.create` hook wraps the persisted invitation with the
 * recipient-facing URL. We forward that wrapper verbatim — the caller can
 * either destructure `{ invitation, inviteUrl }` or read the full record.
 */
export const createInvitation = async (data: InvitationCreateInput): Promise<InvitationCreateResult> => {
    throw new Error("public-skeleton: not implemented");
};

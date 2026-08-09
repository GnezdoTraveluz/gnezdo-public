import { z } from 'zod';
import type { Role } from '../types';
/**
 * Invite form validation.
 *
 * - `role === 'client'` requires `userGroupId` (mirrors backend `before.create`
 *   guard, so the user can fix the mistake locally before submitting).
 * - Other roles may optionally carry a group, but it's not validated here.
 * - The `allowedRoles` parameter locks `role` to exactly the options the
 *   current inviter may grant — `super_admin` passes `['manager','client']`,
 *   `manager` passes `['client']`. A client reaching this UI (shouldn't
 *   happen — middleware + `requireRole` block) would pass `[]`, which makes
 *   the form un-submittable.
 */
export const inviteFormSchema = (allowedRoles: readonly Role[]) => z
    .object({
    email: z.string().email('Email is required'),
    role: z.enum((allowedRoles.length > 0 ? allowedRoles : ['client']) as [
        Role,
        ...Role[]
    ]),
    userGroupId: z.string().optional()
})
    .superRefine((data, ctx) => {
    throw new Error("public-skeleton: not implemented");
});
export type InviteFormValues = z.infer<ReturnType<typeof inviteFormSchema>>;

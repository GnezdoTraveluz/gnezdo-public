import { z } from 'zod';

export const createGroupSchema = z.object({
    name: z.string().min(1, 'Group name is required')
});

export type CreateGroupFormValues = z.infer<typeof createGroupSchema>;

import { z } from 'zod';

/**
 * Schema for the /profile Personal-info section.
 *
 * First / last name and email are required (the backend requires them on every
 * user record). Phone is optional — operators in some markets don't have one
 * on file. Company name is optional too; clients may not yet be assigned to a
 * company, and the field is read-only-ish for them.
 *
 * Per project convention (see /src/containers/properties/schemas/propertyFormSchema.ts),
 * Zod error messages are written in English — translation happens at the UI
 * layer via `FormMessage` if we ever localize them.
 */
export const personalFormSchema = z.object({
    firstName: z.string().min(1, 'First name is required').max(64, 'First name is too long'),
    lastName: z.string().min(1, 'Last name is required').max(64, 'Last name is too long'),
    email: z.string().email('Enter a valid email address'),
    phone: z.string().max(32, 'Phone number is too long').optional().or(z.literal('')),
    companyName: z.string().max(128, 'Company name is too long').optional().or(z.literal(''))
});

export type PersonalFormValues = z.infer<typeof personalFormSchema>;

import { z } from 'zod';

export const taxTypeValues = ['inclusive', 'exclusive'] as const;
export const taxLogicValues = ['percent', 'per-night', 'per-booking', 'per-person', 'per-room', 'per-room-per-night', 'per-person-per-night'] as const;
export const taxKindValues = ['tax', 'city-tax', 'fee'] as const;

export const taxDateRangeSchema = z.object({
    after: z.number(),
    before: z.number()
});

// NOTE: the backend payload field is `applicapleDateRanges` (misspelled in
// gnezdo-back/src/services/taxes/taxes.schema.ts). This form schema uses the
// correctly-spelled `applicableDateRanges` — map it to `applicapleDateRanges`
// when building the API payload (see src/api/taxes/types.ts TaxCreateData).
export const taxSchema = z.object({
    title: z.string().min(1, 'Title is required'),
    type: z.enum(taxTypeValues),
    logic: z.enum(taxLogicValues),
    taxType: z.enum(taxKindValues),
    currency: z.string().min(1, 'Currency is required'),
    amount: z.number(),
    maxNights: z.number().optional(),
    skipNights: z.number().optional(),
    applicableDateRanges: z.array(taxDateRangeSchema).optional()
});

export type TaxDateRangeFormValues = z.infer<typeof taxDateRangeSchema>;
export type TaxFormValues = z.infer<typeof taxSchema>;

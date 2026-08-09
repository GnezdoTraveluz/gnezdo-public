import { z } from 'zod';
export const petsPolicyTypeValues = ['no-pets', 'pets-allowed', 'pets-allowed-with-arrengements', 'assistive-animals-only'] as const;
export const smokingPolicyTypeValues = ['no-smoking', 'smoking-allowed', 'smoking-in-permitted-areas-only'] as const;
export const internetPolicyTypeValues = ['no-internet', 'wired', 'wifi'] as const;
export const internetCoverageValues = ['entire-property', 'public-areas', 'some-rooms', 'business-center'] as const;
export const paymentTypeValues = ['free', 'paid'] as const;
export const parkingPolicyTypeValues = ['none', 'on-site', 'locations-nearby'] as const;
export const parkingReservationTypeValues = ['no-reservation-needed', 'reservation-needed', 'not-available'] as const;
export const parkingPropertyTypeValues = ['public', 'private'] as const;
export const guaranteePaymentTypeValues = ['non-required', 'based-at-nights', 'based-at-percent', 'fixed-amount-per-booking', 'fixed-amount-per-room'] as const;
export const afterReservationPolicyTypeValues = ['free', 'non-refundable', 'pre-payment-is-non-refundable', 'night-based', 'percent-based'] as const;
export const deadlineBasedCancellationDeadlineTypeValues = ['hours', 'days'] as const;
export const deadlineBasedCancellationTypeValues = ['cancellation-not-refundable', 'deadline-based'] as const;
export const deadlineBasedCancellationModeValues = ['percent', 'nights'] as const;
export const nonShowPolicyTypeValues = ['default', 'total-price'] as const;
// Base shapes only — fields that are conditionally required per the matrix
// below are `.optional()` here so the resolver doesn't hard-fail before
// `policySchema`'s top-level `superRefine` runs; the refine adds the real
// per-field issues (with `path`) so RHF can show them on the right input.
export const generalPolicySchema = z.object({
    title: z.string().min(1, 'Title is required'),
    currency: z.string().min(1, 'Currency is required'),
    checkInFrom: z.string().min(1, 'Check-in from is required'),
    checkInTo: z.string().min(1, 'Check-in to is required'),
    checkOutFrom: z.string().min(1, 'Check-out from is required'),
    checkOutTo: z.string().min(1, 'Check-out to is required'),
    selfCheckIn: z.boolean(),
    maxGuests: z.number(),
    onlyAdults: z.boolean(),
    infantMaxAge: z.number().optional(),
    childrenMaxAge: z.number().optional()
});
export const petsPolicySchema = z.object({
    petsPolicyType: z.enum(petsPolicyTypeValues),
    nonRefundablePetFee: z.number().optional(),
    refundableDeposit: z.number().optional()
});
export const smokingPolicySchema = z.object({
    smokingPolicyType: z.enum(smokingPolicyTypeValues)
});
export const internetPolicySchema = z.object({
    internetPolicyType: z.enum(internetPolicyTypeValues),
    coverage: z.enum(internetCoverageValues).optional(),
    paymentType: z.enum(paymentTypeValues).optional(),
    cost: z.number().optional()
});
export const parkingPolicySchema = z.object({
    parkingPolicyType: z.enum(parkingPolicyTypeValues),
    parkingReservationType: z.enum(parkingReservationTypeValues).optional(),
    parkingPropertyType: z.enum(parkingPropertyTypeValues).optional(),
    paymentType: z.enum(paymentTypeValues).optional(),
    cost: z.number().optional()
});
export const cleaningPolicySchema = z.object({
    enhancedCleaning: z.boolean().optional(),
    partnerHygieneLink: z.string().optional(),
    cleaningPractisesDescription: z.string().optional()
});
export const cancellationPolicySchema = z.object({
    title: z.string().min(1, 'Title is required'),
    currency: z.string().min(1, 'Currency is required'),
    guaranteePaymentType: z.enum(guaranteePaymentTypeValues),
    guaranteePaymentAmount: z.number().optional(),
    guaranteePaymentCancel: z.boolean().optional(),
    guaranteePaymentCollectBeforeDays: z.number().optional(),
    afterReservationPolicyType: z.enum(afterReservationPolicyTypeValues),
    afterReservationPolicyAmount: z.number().optional(),
    deadlineBasedCancellation: z.boolean().optional(),
    deadlineBasedCancellationDeadlineType: z.enum(deadlineBasedCancellationDeadlineTypeValues).optional(),
    deadlineBasedCancellationDeadlineAmount: z.number().optional(),
    deadlineBasedCancellationType: z.enum(deadlineBasedCancellationTypeValues).optional(),
    deadlineBasedCancellationMode: z.enum(deadlineBasedCancellationModeValues).optional(),
    deadlineBasedCancellationPenalty: z.number().optional(),
    nonShowPolicyType: z.enum(nonShowPolicyTypeValues)
});
const REQUIRED = 'Required';
const policyObjectSchema = z.object({
    generalPolicy: generalPolicySchema.optional(),
    petsPolicy: petsPolicySchema.optional(),
    smokingPolicy: smokingPolicySchema.optional(),
    internetPolicy: internetPolicySchema.optional(),
    parkingPolicy: parkingPolicySchema.optional(),
    cleaningPolicy: cleaningPolicySchema.optional(),
    cancellationPolicy: cancellationPolicySchema.optional()
});
export const policySchema = policyObjectSchema.superRefine((data, ctx) => {
    throw new Error("public-skeleton: not implemented");
});
export type GeneralPolicyFormValues = z.infer<typeof generalPolicySchema>;
export type PetsPolicyFormValues = z.infer<typeof petsPolicySchema>;
export type SmokingPolicyFormValues = z.infer<typeof smokingPolicySchema>;
export type InternetPolicyFormValues = z.infer<typeof internetPolicySchema>;
export type ParkingPolicyFormValues = z.infer<typeof parkingPolicySchema>;
export type CleaningPolicyFormValues = z.infer<typeof cleaningPolicySchema>;
export type CancellationPolicyFormValues = z.infer<typeof cancellationPolicySchema>;
export type PolicyFormValues = z.infer<typeof policyObjectSchema>;

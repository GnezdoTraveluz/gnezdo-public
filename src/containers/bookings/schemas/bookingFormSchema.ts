import { z } from 'zod';

export const bookingStatusValues = ['confirmed', 'pending', 'cancelled', 'checked_in', 'checked_out', 'no_show'] as const;

export const bookingSourceValues = ['telephone', 'website', 'email', 'walk-in', 'other'] as const;

export const paymentMethodValues = ['credit_card', 'bank_transfer', 'cash', 'ota_collect'] as const;

export const paymentStatusValues = ['paid', 'pending', 'failed', 'refunded'] as const;

const bookingDatesSchema = z
    .object({
        start: z.number(),
        end: z.number()
    })
    .refine((dates) => dates.end > dates.start, {
        message: 'End date must be after start date',
        path: ['end']
    });

const customerDetailsSchema = z.object({
    firstName: z.string().min(1, 'First name is required'),
    lastName: z.string().min(1, 'Last name is required'),
    email: z.string().email('Invalid email address').optional(),
    phone: z.string().optional(),
    country: z.string().optional()
});

const occupancySchema = z.object({
    adults: z.number().min(1, 'At least one adult is required'),
    children: z.number().min(0).optional(),
    infants: z.number().min(0).optional()
});

const paymentDetailsSchema = z.object({
    method: z.enum(paymentMethodValues),
    status: z.enum(paymentStatusValues)
});

export const bookingFormSchema = z.object({
    propertyId: z.string().min(1, 'Property is required'),
    dates: bookingDatesSchema,
    customerDetails: customerDetailsSchema,
    occupancy: occupancySchema,
    totalPrice: z.number().min(0, 'Total price must be 0 or greater'),
    currency: z.string().min(1, 'Currency is required'),
    paymentDetails: paymentDetailsSchema,
    roomTypeId: z.string().optional(),
    ratePlanId: z.string().optional(),
    status: z.enum(bookingStatusValues).optional().default('pending'),
    // BE may write any OTA name (e.g. "BookingCom", "Airbnb") — accept
    // strings wider than the historical enum so a round-trip from the
    // server passes typecheck. The UI select still narrows to
    // `bookingSourceValues` for create flows.
    source: z.string().optional().default('other'),
    arrivalTime: z.string().optional(),
    notes: z.string().optional()
});

export type BookingFormValues = z.infer<typeof bookingFormSchema>;

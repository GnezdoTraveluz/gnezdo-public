'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { createBooking } from '@/api/bookings/createBooking';
import { updateBooking } from '@/api/bookings/updateBooking';
import { DateRangePopoverField } from '@/components/custom/DateRangePopoverField';
import { DEFAULT_COUNTRY, PhoneInput, fromE164OrFallback, toBareDigits } from '@/components/custom/PhoneInput';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Sheet, SheetContent, SheetFooter, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { isKnownOtaCode } from '@/config/channels.config';
import { useAutoCountryFromPhone } from '@/containers/bookings/hooks/useAutoCountryFromPhone';
import { ChannelSourceLabel } from '@/containers/channex/components/ChannelSourceLabel';
import { NumberField } from '@/containers/properties/components/form/NumberField';
import { TimeField } from '@/containers/properties/components/form/TimeField';
import { CURRENCIES } from '@/utils/config';
import { bookingFormSchema, bookingSourceValues, bookingStatusValues, paymentMethodValues, paymentStatusValues, type BookingFormValues } from '../schemas/bookingFormSchema';
// Local formatters used by the drawer; kept here so future date inputs can share them.
import { BookingsCountrySelect } from './BookingsCountrySelect';
import type { FormTarget } from '../types';
import type { Booking } from '@/api/bookings/types';
import type { Property } from '@/api/properties/types';
import type { z } from 'zod';
// `status`/`source` are `.optional().default(...)` in the schema, so the zod
// *input* type (what `zodResolver` types `useForm` against) differs from the
// *output* type (`BookingFormValues` — what `handleSubmit` delivers once
// validated). Every default-values branch below already supplies concrete
// values for both fields, so `BookingFormInput` is satisfied in practice;
// this only reconciles the resolver's declared generic with `useForm`.
type BookingFormInput = z.input<typeof bookingFormSchema>;
const DEFAULT_VALUES: BookingFormValues = {
    propertyId: '',
    dates: { start: 0, end: 0 },
    customerDetails: { firstName: '', lastName: '' },
    occupancy: { adults: 1 },
    totalPrice: 0,
    currency: 'USD',
    paymentDetails: { method: 'cash', status: 'pending' },
    status: 'pending',
    // Concierge pre-fill — most new bookings come in via phone. Override in
    // the Full-details disclosure if the source differs.
    source: 'telephone',
    notes: ''
};
const buildDefaultValues = (target: FormTarget): BookingFormInput => {
    throw new Error("public-skeleton: not implemented");
};
interface BookingFormDrawerProps {
    target: FormTarget;
    properties: Property[];
    onClose: () => void;
    onSaved: () => void;
    /** All bookings visible to the current view — used to flag date-range overlaps on the selected property before submission. */
    bookings?: Booking[];
    /** The booking being edited (when `target.mode === 'edit'`). Excluded from overlap checks so we don't flag the row against itself. */
    bookingBeingEdited?: Booking;
}
/**
 * Create/edit form for a single booking, validated by `bookingFormSchema`.
 * Prefilled either from `target.prefill` (create-from-calendar cell/drag) or
 * `target.booking` (edit). On submit, calls `createBooking`/`updateBooking`
 * directly — the real-time update to list/calendar state comes back through
 * the feathers socket listeners owned by `BookingsUI`, so this component
 * only needs to toast + close.
 */
export function BookingFormDrawer({ target, properties, onClose, onSaved, bookings, bookingBeingEdited }: BookingFormDrawerProps) {
    throw new Error("public-skeleton: not implemented");
}
type ContactTabsProps = {
    form: ReturnType<typeof useForm<BookingFormInput, unknown, BookingFormValues>>;
    t: ReturnType<typeof useTranslations<'bookings'>>;
};
function ContactTabs({ form, t }: ContactTabsProps) {
    throw new Error("public-skeleton: not implemented");
}

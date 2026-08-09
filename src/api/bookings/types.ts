export type BookingStatus = 'confirmed' | 'pending' | 'cancelled' | 'checked_in' | 'checked_out' | 'no_show';

export type BookingSource =
    | 'telephone'
    | 'website'
    | 'email'
    | 'walk-in'
    | 'other'
    | 'bookingcom'
    | 'BookingCom'
    | 'airbnb'
    | 'Airbnb'
    | 'expedia'
    | 'Expedia'
    | 'agoda'
    | 'Agoda'
    | 'ostrovok'
    | 'Ostrovok'
    | 'hotelscom'
    | 'HotelsCom'
    | 'hostelworld'
    | 'Hostelworld'
    | 'googlehotel'
    | 'GoogleHotel'
    | 'tripadvisor'
    | 'Tripadvisor'
    | 'trip'
    | 'Trip'
    | 'ctrip'
    | 'Ctrip'
    | 'despegar'
    | 'Despegar'
    | 'vrbo'
    | 'VRBO'
    | 'hrs'
    | 'HRS'
    | (string & {});

export type PaymentMethod = 'credit_card' | 'bank_transfer' | 'cash' | 'ota_collect';

export type PaymentStatus = 'paid' | 'pending' | 'failed' | 'refunded';

export interface BookingDates {
    /** Unix epoch milliseconds for local check-in date. */
    start: number;
    /** Unix epoch milliseconds for inclusive local last night. */
    end: number;
}

export interface CustomerDetails {
    firstName: string;
    lastName: string;
    email?: string;
    phone?: string;
    address?: string;
    city?: string;
    country?: string;
    postalCode?: string;
}

export interface Occupancy {
    adults: number;
    children?: number;
    infants?: number;
}

export interface PaymentDetails {
    method: PaymentMethod;
    status: PaymentStatus;
    /** OTA channel reservation code (e.g. Booking.com confirmation #). */
    otaReservationCode?: string;
    /** OTA-reported payment instruction: 'property' (hotel collects) | 'ota' (channel collects). */
    paymentCollect?: 'property' | 'ota' | string;
    /** OTA-reported payment medium: 'credit_card' | 'bank_transfer' | … */
    paymentType?: string;
}

export interface Guarantee {
    cardType?: string;
    cardNumberMasked?: string;
    cardholderName?: string;
    expirationDate?: string;
    isVirtual?: boolean;
}

export interface Booking {
    _id: string;
    type: 'offline';
    source: BookingSource;
    status: BookingStatus;
    dates: BookingDates;
    arrivalTime?: string;
    customerDetails: CustomerDetails;
    roomTypeId?: string;
    ratePlanId?: string;
    propertyId: string;
    occupancy: Occupancy;
    totalPrice: number;
    currency: string;
    paymentDetails: PaymentDetails;
    notes?: string;
    /** Revision-log status surfaced in the details drawer (Channel
     *  acknowledgment state — 'pending' | 'accepted' | 'failed'). */
    ackStatus?: string;
    /** Unix epoch milliseconds for latest successful channel acknowledgement. */
    ackAcceptedAt?: number;
    /** Unix epoch milliseconds for latest failed channel acknowledgement. */
    ackFailedAt?: number;
    /** Internal Channex-side booking UUID. Kept on the doc for ack
     *  tracking; FE displays it read-only. */
    channexBookingId?: string;
    /** Raw OTA breakdown — taxes per night, services, day-by-day rate. */
    taxesData?: Array<{ name: string; total_price: string; type: string; is_inclusive: boolean }>;
    servicesData?: Array<{ name: string; nights: number; persons: number; price_mode: string; price_per_unit: string; total_price: string }>;
    daysData?: Record<string, string>;
    /** Masked card snapshot the channel provides for chargeback handling.
     *  Sensitive auth data (CVV) is never stored. */
    guarantee?: Guarantee;
    createdBy: string;
    updatedBy: string;
    /** Unix epoch milliseconds assigned when booking document is created. */
    createdAt: number;
    /** Unix epoch milliseconds assigned when booking document is changed. */
    updatedAt: number;
}

export interface FetchBookingsQuery {
    query?: Record<string, unknown>;
}

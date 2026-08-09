/**
 * Cross-feature OTA / channel constants. Extracted from legacy PROVIDER_LABELS
 * (messages) and OTA_LABELS (reviews), plus the brand colors used alongside
 * `react-icons/si` (SiAirbnb, SiBookingdotcom) across dashboard/bookings/channex pages.
 *
 * Feature pages may extend this with their own local aliases as needed.
 */
export const CHANNEL = {
    AIRBNB: 'Airbnb',
    BOOKING_COM: 'BookingCom',
    EXPEDIA: 'Expedia',
    AGODA: 'Agoda',
    OSTROVOK: 'Ostrovok',
    HOTELS_COM: 'HotelsCom',
    HOSTELWORLD: 'Hostelworld',
    GOOGLE_HOTEL: 'GoogleHotel',
    TRIPADVISOR: 'Tripadvisor',
    TRIP: 'Trip',
    CTRIP: 'Ctrip',
    DESPEGAR: 'Despegar',
    VRBO: 'VRBO',
    HRS: 'HRS'
} as const;
export type ChannelCode = (typeof CHANNEL)[keyof typeof CHANNEL];
/** All known OTA codes in lowercased form for case-insensitive lookup.
 *  Includes legacy Channex variants (`AirBNB`, `OstrovokRu`, `GoogleHotelARI`,
 *  `TripadvisorRentals`, `Vrbo`) that the BE has shipped in the wild. */
const KNOWN_OTA_CODES: ReadonlySet<string> = new Set([
    'airbnb',
    'airbnb', // legacy mixed-case from reviews.tsx
    'bookingcom',
    'expedia',
    'agoda',
    'ostrovok',
    'ostrovokru',
    'hotelscom',
    'hostelworld',
    'googlehotel',
    'googlehotelari',
    'tripadvisor',
    'tripadvisorrentals',
    'trip',
    'trip.com',
    'ctrip',
    'despegar',
    'vrbo',
    'hrs'
]);
/** PM-form sources — written by the local booking form (BE resolver default
 *  is 'other' per `bookings.schema.ts`). Displayed verbatim: `telephone` stays
 *  `telephone`, `other` stays `other`. Mirrors the FE `bookingSourceValues`
 *  enum (`bookingFormSchema.ts`). */
const PM_SOURCE_CODES: ReadonlySet<string> = new Set(['other', 'telephone', 'website', 'email', 'walk-in']);
/** Human-readable labels, keyed by the provider/OTA code returned by the API.
 *  All keys are normalised to lowercase for case-insensitive lookup; the
 *  `getChannelLabel` helper handles the conversion. */
const CHANNEL_LABELS_NORMALISED: Record<string, string> = {
    bookingcom: 'Booking.com',
    airbnb: 'Airbnb',
    expedia: 'Expedia',
    agoda: 'Agoda',
    ostrovok: 'Ostrovok',
    ostrovokru: 'Ostrovok',
    hotelscom: 'Hotels.com',
    hostelworld: 'Hostelworld',
    googlehotel: 'Google Hotels',
    googlehotelari: 'Google Hotels ARI',
    tripadvisor: 'Tripadvisor',
    tripadvisorrentals: 'Tripadvisor Rentals',
    trip: 'Trip.com',
    'trip.com': 'Trip.com',
    ctrip: 'Ctrip',
    despegar: 'Despegar',
    vrbo: 'Vrbo',
    hrs: 'HRS'
};
export function getChannelLabel(code: string | null | undefined, fallback = 'OTA'): string {
    throw new Error("public-skeleton: not implemented");
}
/** True when `code` matches a known OTA channel (case-insensitive). */
export function isKnownOtaCode(code: string | null | undefined): boolean {
    throw new Error("public-skeleton: not implemented");
}
/** Brand colors for OTA icons (react-icons/si: SiAirbnb, SiBookingdotcom, …).
 *  Keys are normalised to lowercase for case-insensitive lookup. */
const CHANNEL_BRAND_COLORS_NORMALISED: Record<string, string> = {
    bookingcom: '#003580',
    airbnb: '#FF5A5F',
    expedia: '#FFCB05',
    agoda: '#003580',
    ostrovok: '#00A651',
    ostrovokru: '#00A651',
    hotelscom: '#D32F2F',
    hostelworld: '#245757',
    googlehotel: '#4285F4',
    googlehotelari: '#4285F4',
    tripadvisor: '#00AA6C',
    tripadvisorrentals: '#00AA6C',
    trip: '#0066CC',
    'trip.com': '#0066CC',
    ctrip: '#2577E3',
    despegar: '#3CC2CF',
    vrbo: '#1B3A6B',
    hrs: '#D32F2F'
};
export function getChannelBrandColor(code: string | null | undefined): string | undefined {
    throw new Error("public-skeleton: not implemented");
}

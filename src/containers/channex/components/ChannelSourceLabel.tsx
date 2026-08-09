'use client';
import { Globe } from 'lucide-react';
import { type IconType } from 'react-icons';
import { SiAirbnb, SiBookingdotcom, SiExpedia, SiHotelsdotcom, SiTripadvisor, SiTripdotcom } from 'react-icons/si';
import { getChannelBrandColor, getChannelLabel } from '@/config/channels.config';
import { cn } from '@/lib/utils';
interface ChannelSourceLabelProps {
    /** Raw source code as the API returns it (e.g. `bookingcom`, `AirBNB`, `BookingCom`). Case-insensitive. */
    source: string | null | undefined;
    /** Fallback label when `source` is empty / unknown. Defaults to "OTA". */
    fallback?: string;
    /** Show the icon. Default true. */
    showIcon?: boolean;
    /** Icon size in px. Default 14. */
    iconSize?: number;
    className?: string;
    iconClassName?: string;
}
const ICON_FOR_CODE: Record<string, IconType | typeof Globe | undefined> = {
    airbnb: SiAirbnb,
    bookingcom: SiBookingdotcom,
    'booking.com': SiBookingdotcom,
    expedia: SiExpedia,
    hotelscom: SiHotelsdotcom,
    'hotels.com': SiHotelsdotcom,
    tripadvisor: SiTripadvisor,
    tripadvisorrentals: SiTripadvisor,
    trip: SiTripdotcom,
    'trip.com': SiTripdotcom,
    // Channels without a dedicated Si icon fall back to a generic globe.
    // Includes all legacy Channex variants (`OstrovokRu`, `GoogleHotelARI`).
    hostelworld: Globe,
    googlehotel: Globe,
    googlehotelari: Globe,
    ctrip: Globe,
    agoda: Globe,
    ostrovok: Globe,
    ostrovokru: Globe,
    despegar: Globe,
    vrbo: Globe,
    hrs: Globe
};
const iconForCode = (code: string): IconType | typeof Globe | undefined => ICON_FOR_CODE[code.toLowerCase().trim()];
/**
 * Renders an OTA source as `icon · label`. Single source of truth for how a
 * channel name appears in the FE — used by the booking drawer footer, the
 * list table cell, the form select option, and the calendar tooltip so the
 * operator sees the same brand glyph + label everywhere.
 *
 *   - Brand glyph from `react-icons/si` tinted with the channel's official
 *     colour when available.
 *   - Channels without a dedicated Si icon fall back to lucide's `Globe` so
 *     the row never goes icon-less.
 *   - Label resolves through `getChannelLabel` (which handles legacy case
 *     variants like `AirBNB`).
 */
export function ChannelSourceLabel({ source, fallback = 'OTA', showIcon = true, iconSize = 14, className, iconClassName }: ChannelSourceLabelProps) {
    throw new Error("public-skeleton: not implemented");
}

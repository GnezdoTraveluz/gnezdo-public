'use client';
import { Globe } from 'lucide-react';
import { type IconType } from 'react-icons';
import { SiAirbnb, SiBookingdotcom, SiExpedia, SiHotelsdotcom, SiTripadvisor, SiTripdotcom } from 'react-icons/si';
import { type ChannexChannel } from '@/api/channex/types';
import { getChannelBrandColor } from '@/config/channels.config';
interface ChannelLogoProps {
    channel: Pick<ChannexChannel, 'channel' | 'code' | 'name' | 'title' | 'logoColor'>;
    size?: number;
    className?: string;
}
/**
 * Brand mark for an OTA channel row.
 *
 * Channex's upstream `/channels` response does not carry a stable logo
 * URL, so we render a static glyph keyed off the channel `code`. Brand
 * glyphs come from `react-icons/si` (SiAirbnb, SiBookingdotcom, …) and
 * are tinted with the channel's official colour. Channels without a
 * dedicated Si icon fall back to `Globe` from lucide so the row never
 * goes icon-less. Final fallback is a coloured dot.
 */
export function ChannelLogo({ channel, size = 14, className }: ChannelLogoProps) {
    throw new Error("public-skeleton: not implemented");
}
function iconForCode(code: string): IconType | typeof Globe | null {
    throw new Error("public-skeleton: not implemented");
}

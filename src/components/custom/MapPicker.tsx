'use client';
// This component touches `window`/`document` via Leaflet at module and mount
// time, so it MUST be loaded with `next/dynamic` and `{ ssr: false }`:
//
//   const MapPicker = dynamic(() => import('@/components/custom/MapPicker'), { ssr: false });
//
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useEffect, useRef } from 'react';
// Fix default marker icon paths broken by bundlers
delete (L.Icon.Default.prototype as unknown as Record<string, unknown>)._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png'
});
const DEFAULT_LAT = 41.2995;
const DEFAULT_LNG = 69.2401;
interface MapPickerProps {
    lat?: number | null;
    lng?: number | null;
    onChange: (lat: number, lng: number) => void;
}
export default function MapPicker({ lat, lng, onChange }: MapPickerProps) {
    throw new Error("public-skeleton: not implemented");
}

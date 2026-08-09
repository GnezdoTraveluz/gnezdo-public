'use client';
import { Locate } from 'lucide-react';
import dynamic from 'next/dynamic';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { useWatch, type Control } from 'react-hook-form';
import { toast } from 'sonner';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CITIES_BY_REGION, COUNTRIES, REGIONS } from '@/utils/config';
import { FIELD_LIMITS, type PropertyFormValues } from '../../schemas/propertyFormSchema';
import { geocode } from '../../utils/geocode';
import { NumberField } from './NumberField';
import { RequiredFormLabel } from './RequiredFormLabel';
// MapPicker touches window/document via Leaflet — must load client-only.
const MapPicker = dynamic(() => import('@/components/custom/MapPicker'), { ssr: false });
const TIMEZONE_OPTIONS = ['Asia/Tashkent', 'Asia/Almaty', 'Asia/Dubai', 'Europe/Moscow', 'Europe/London', 'UTC'] as const;
interface LocationSectionProps {
    control: Control<PropertyFormValues>;
    latitude: number;
    longitude: number;
    onCoordinatesChange: (lat: number, lng: number) => void;
}
/**
 * Stateless — country/region/city/address/timezone/postal fields plus the
 * map picker. Latitude/longitude are passed down explicitly (rather than
 * read via `useWatch` here) so the parent controls re-render timing.
 */
export function LocationSection({ control, latitude, longitude, onCoordinatesChange }: LocationSectionProps) {
    throw new Error("public-skeleton: not implemented");
}

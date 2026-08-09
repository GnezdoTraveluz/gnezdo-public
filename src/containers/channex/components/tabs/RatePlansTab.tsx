'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useChannexTranslations } from '@/hooks/useTranslations';
interface RatePlansTabProps {
    propertyId: string;
}
// Rate plans and room types are NOT separate collections — they live
// on the property object as `channexRatePlanId` / `channexRoomTypeId`.
// There is no `channexRatePlans` / `channexRoomTypes` BE service to
// call. This tab previously fetched from a non-existent service and
// displayed the empty result; the proper fix is to display the IDs
// directly from the property and a single "open in Channex" link
// to view the rate plan details on the Channex side. The full
// table of rate plan / room type fields would require a new BE
// endpoint (GET /rate_plans/:id) — that's a follow-up. (See
// CLAUDE.md / CHANNEX_RULES.md §10.)
export function RatePlansTab({ propertyId }: RatePlansTabProps) {
    throw new Error("public-skeleton: not implemented");
}

'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useChannexTranslations } from '@/hooks/useTranslations';
interface RoomTypesTabProps {
    propertyId: string;
}
// Room types are NOT a separate collection — they live on the
// property object as `channexRoomTypeId`. There is no
// `channexRoomTypes` BE service to call. This tab previously
// fetched from a non-existent service and displayed the empty
// result; the proper fix is to display the ID directly from the
// property and direct operators to the Channex mapping dialog
// for the full configuration. (See CLAUDE.md / CHANNEX_RULES.md
// §10.)
export function RoomTypesTab({ propertyId }: RoomTypesTabProps) {
    throw new Error("public-skeleton: not implemented");
}

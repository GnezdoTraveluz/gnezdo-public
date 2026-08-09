'use client';
import { useEffect, useRef, useState } from 'react';
import { fetchChannexAvailabilityRules } from '@/api/channex/fetchChannexAvailabilityRules';
import { type ChannexAvailabilityRule } from '@/api/channex/types';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useChannexTranslations } from '@/hooks/useTranslations';
interface RulesTabProps {
    propertyId: string;
}
export function RulesTab({ propertyId }: RulesTabProps) {
    throw new Error("public-skeleton: not implemented");
}

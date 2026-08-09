'use client';
import { useEffect, useState } from 'react';
import { fetchChannexChannelMappings } from '@/api/channex/fetchChannexChannelMappings';
import { fetchChannexChannels } from '@/api/channex/fetchChannexChannels';
import { type ChannexChannel, type ChannexChannelMapping } from '@/api/channex/types';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { getChannelLabel } from '@/config/channels.config';
import { useIsSuperadmin } from '@/hooks/useRole';
import { useChannexTranslations } from '@/hooks/useTranslations';
import { relativeTime } from '../../utils/relativeTime';
import { ChannelLogo } from '../ChannelLogo';
interface MappingTabProps {
    propertyId: string;
    propertyTitle: string;
}
export function MappingTab({ propertyId, propertyTitle }: MappingTabProps) {
    throw new Error("public-skeleton: not implemented");
}

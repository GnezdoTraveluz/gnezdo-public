'use client';
import { AlertTriangle, Loader2, RefreshCw } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';
import { enqueueChannexReconcile } from '@/api/channex/enqueueChannexReconcile';
import { fetchChannexAriOutbox } from '@/api/channex/fetchChannexAriOutbox';
import { fetchChannexAriTasks } from '@/api/channex/fetchChannexAriTasks';
import { fetchChannexRateLimit } from '@/api/channex/fetchChannexRateLimit';
import { fetchChannexSyncPending } from '@/api/channex/fetchChannexSyncPending';
import { fetchChannexSyncState } from '@/api/channex/fetchChannexSyncState';
import { type ChannexAriOutboxEntry, type ChannexAriTask, type ChannexPendingSync, type ChannexRateLimit, type ChannexSyncState } from '@/api/channex/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useChannexTranslations } from '@/hooks/useTranslations';
import { relativeTime } from '../../utils/relativeTime';
interface TasksTabProps {
    propertyId: string;
}
/**
 * Compact primary/ARI quota pill. Polled every 10s — cheap read; never
 * rendered as a fresh-overlay (`null` while loading keeps the layout stable).
 * The deleted `RateLimitQuota.tsx` was archive-only; this is its
 * in-place replacement inside the Tasks tab so superadmin can spot rate-
 * limit pressure during debugging.
 */
function RateLimitQuotaInline() {
    throw new Error("public-skeleton: not implemented");
}
export function TasksTab({ propertyId }: TasksTabProps) {
    throw new Error("public-skeleton: not implemented");
}

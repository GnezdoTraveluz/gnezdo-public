'use client';
import { AlertTriangle, Building2, Check, Loader2, Plus } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { updateUser } from '@/api/users/updateUser';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { CreateGroupDialog } from './CreateGroupDialog';
import type { UserGroup } from '../types';
interface AssignGroupDrawerProps {
    open: boolean;
    target: {
        id: string;
        label: string;
    } | null;
    groups: UserGroup[];
    onClose: () => void;
    onAssigned?: () => void;
}
/**
 * Sheet that lets the admin or manager assign a one-time `userGroupId` to a
 * user. The backend's `before.patch` hook will reject any reassignment once
 * a group is set, so the **disclaimer is required**: it explains why the
 * picker becomes inert after a successful assignment.
 */
export function AssignGroupDrawer({ open, target, groups, onClose, onAssigned }: AssignGroupDrawerProps) {
    throw new Error("public-skeleton: not implemented");
}

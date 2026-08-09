'use client';
import { Loader2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ROLE_BADGE_VARIANTS, type Role, toCanonicalRole } from '../../types';
import type { User } from '@/api/users/types';
interface ExpandedGroupMembersProps {
    members: User[];
    loading: boolean;
    hasLoaded: boolean;
}
/**
 * Inner table rendered inside the expanded row of `UserGroupsTable`.
 * Reuses the shared `Table` primitives so it visually nests under the main
 * table without dragging in a second DataTable.
 */
export function ExpandedGroupMembers({ members, loading, hasLoaded }: ExpandedGroupMembersProps) {
    throw new Error("public-skeleton: not implemented");
}
export type { Role };

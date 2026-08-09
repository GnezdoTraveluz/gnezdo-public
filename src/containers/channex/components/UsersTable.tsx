'use client';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { type ChannexChannel } from '@/api/channex/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useChannexTranslations } from '@/hooks/useTranslations';
import { type Role } from '@/lib/rbac/roles';
import { type UsersWithChannexRow } from '../types';
import { UNKNOWN_OWNER_ID } from '../utils/joinUsersWithChannex';
import { ExpandableTable } from './ExpandableTable';
import { UserPropertiesTable } from './UserPropertiesTable';
interface UsersTableProps {
    rows: UsersWithChannexRow[];
    /** All channels visible on this channex list page — cached at the parent so each expanded row subscribes to the same list. */
    channels: ChannexChannel[];
    role: Role;
    loading?: boolean;
    currentPage: number;
    totalPages: number;
    totalItems: number;
    pageSize: number;
    onPageChange: (page: number) => void;
    /** Local property id from `?propertyId=` deep-link. When non-empty
     *  AND `hintAction` is set, the table expands the owner row
     *  containing this property and forwards the hint to
     *  `UserPropertiesTable` so the matching "Open config" button
     *  can pulse + scroll into view. */
    hintPropertyId?: string;
    /** Deep-link action from `?action=`. Today only `openConfig`
     *  triggers a hint. Other values are ignored. */
    hintAction?: string;
    /** Forwarded to `UserPropertiesTable` → `<ChannexMappingDialog>` so
     *  the channels list refetches when the dialog closes. See
     *  `.claude/rules/channex-mapping-dialog-refetch.md`. */
    onMappingClosed?: () => void;
    mappingsRefreshKey?: number;
}
/**
 * Outer sortable + expandable users table.
 *
 * Expand state is local — a Set of user `_id`s. No URL sync needed for
 * expansion because (a) the joined dataset is small and (b) the parent
 * already syncs `search` and `page` to the URL.
 *
 * Pagination footer mirrors `src/components/data-table.tsx` exactly
 * (chevrons-first / chevrons-prev / page-number strip / chevrons-next /
 * chevrons-last). Loading state renders the same spinner pattern as
 * DataTable when the parent reports `loading` AND no rows are present
 * yet (subsequent fetches keep the previous rows visible — matches
 * DataTable's behavior of replacing the table with a spinner only when
 * `loading` AND `data.length === 0`).
 */
export function UsersTable({ rows, channels, role, loading = false, currentPage, totalPages, totalItems, pageSize, onPageChange, hintPropertyId = '', hintAction = '', onMappingClosed, mappingsRefreshKey }: UsersTableProps) {
    throw new Error("public-skeleton: not implemented");
}

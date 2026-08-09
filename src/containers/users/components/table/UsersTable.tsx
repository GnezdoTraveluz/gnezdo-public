'use client';
import { useTranslations } from 'next-intl';
import DataTable from '@/components/data-table';
import { getUserColumns } from '../../utils/config';
import type { Role, UserGroup, UserWithGroupName } from '../../types';
interface UsersTableProps {
    tableTitle?: React.ReactNode;
    users: UserWithGroupName[];
    loading: boolean;
    groups: UserGroup[];
    currentUserRole: Role | null;
    /** Current user's `_id` — disables the row's status Switch so an
     *  operator can't accidentally lock themselves out. */
    currentUserId?: string;
    onAssignGroup: (user: UserWithGroupName) => void;
    /** Fire-and-forget toggle. Parent calls `patchStatus` directly
     *  with the flipped value — no confirmation dialog. */
    onToggleStatus: (user: UserWithGroupName, nextChecked: boolean) => void;
    pendingStatusId: string | null;
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
    pageSize: number;
    totalItems: number;
}
export function UsersTable({ tableTitle, users, loading, groups, currentUserRole, currentUserId, onAssignGroup, onToggleStatus, pendingStatusId, currentPage, totalPages, onPageChange, pageSize, totalItems }: UsersTableProps) {
    throw new Error("public-skeleton: not implemented");
}

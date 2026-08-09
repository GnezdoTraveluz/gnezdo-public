'use client';
import { Users2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import DataTable from '@/components/data-table';
import { Button } from '@/components/ui/button';
import { useUserGroupRowExpansion } from '../../hooks/useUserGroupRowExpansion';
import { type Role } from '../../types';
import { getUserGroupColumns } from '../../utils/config';
import { ExpandedGroupMembers } from './ExpandedGroupMembers';
import type { UserGroup } from '@/api/userGroups/types';
import type { User } from '@/api/users/types';
interface UserGroupsTableProps {
    tableTitle?: React.ReactNode;
    groups: UserGroup[];
    loading: boolean;
    /** Snapshot of users used to derive the member-count column. */
    users: User[];
    currentUserRole: Role | null;
    editingId: string | null;
    draftName: string;
    onDraftNameChange: (value: string) => void;
    savingId: string | null;
    onStartRename: (group: UserGroup) => void;
    onCommitRename: (group: UserGroup) => void;
    onCancelRename: () => void;
    onDeleteRequest: (group: UserGroup) => void;
    onCreate: () => void;
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
    pageSize: number;
    totalItems: number;
}
/**
 * Wraps `DataTable` with the groups column factory. Owns expand state via
 * `useUserGroupRowExpansion` (the custom hook that lazy-fetches each group's
 * members and patches them through real-time user events). Inline rename
 * state lives in the page-level container so `UserGroupsListUI` keeps full
 * control — this component just renders the column factory's output.
 */
export function UserGroupsTable({ tableTitle, groups, loading, users, currentUserRole, editingId, draftName, onDraftNameChange, savingId, onStartRename, onCommitRename, onCancelRename, onDeleteRequest, onCreate, currentPage, totalPages, onPageChange, pageSize, totalItems }: UserGroupsTableProps) {
    throw new Error("public-skeleton: not implemented");
}

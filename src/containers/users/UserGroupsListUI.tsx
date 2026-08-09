'use client';
import { debounce } from 'lodash';
import { usePathname, useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useCallback, useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';
import { apiServices } from '@/api/services';
import { deleteUserGroup } from '@/api/userGroups/deleteUserGroup';
import { fetchUserGroups } from '@/api/userGroups/fetchUserGroups';
import { SearchInput } from '@/components/custom/SearchInput';
import { PAGE_SIZE } from '@/config/general';
import feathersClient from '@/services/feathersClient';
import { type FeathersResponse } from '@/types';
import { CreateGroupDialog } from './components/CreateGroupDialog';
import { DeleteGroupDialog } from './components/DeleteGroupDialog';
import { UserGroupsTable } from './components/table/UserGroupsTable';
import { type Role, toCanonicalRole, type UserWithGroupName } from './types';
import type { UserGroup } from '@/api/userGroups/types';
import type { UserData } from '@/containers/auth/types';
interface UserGroupsListUIProps {
    initialGroups: FeathersResponse<UserGroup>;
    initialUsers: UserWithGroupName[];
    currentUser: UserData | undefined;
    searchParams: {
        page?: string;
        pageSize?: string;
        search?: string;
    } | undefined;
}
/**
 * /users/groups — list view. Mirrors `UsersListUI` and `InvitationsListUI`
 * exactly: SSR + URL searchParams for page/search, debounced client-side
 * refetch, real-time merges of `userGroups` service events, title block
 * rendered inside the table.
 */
export default function UserGroupsListUI({ initialGroups, initialUsers, currentUser, searchParams }: UserGroupsListUIProps) {
    throw new Error("public-skeleton: not implemented");
}

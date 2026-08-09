'use client';
import { debounce } from 'lodash';
import { usePathname, useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useCallback, useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';
import { apiServices } from '@/api/services';
import { fetchUsers as fetchUsersApi } from '@/api/users/fetchUsers';
import { PAGE_SIZE } from '@/config/general';
import { shouldHideSuperadminRow } from '@/containers/users/utils/roleFilter';
import { buildGroupFilter, usersScopeClause } from '@/containers/users/utils/roleFilter';
import feathersClient from '@/services/feathersClient';
import { type FeathersResponse } from '@/types';
import { AssignGroupDrawer } from './components/AssignGroupDrawer';
import { UsersTable } from './components/table/UsersTable';
import { UsersFilters } from './components/UsersFilters';
import { type Role, type UserWithGroupName, toCanonicalRole } from './types';
import type { UserGroup } from '@/api/userGroups/types';
import type { UserData } from '@/containers/auth/types';
interface UsersListUIProps {
    initialUsers: FeathersResponse<UserWithGroupName>;
    initialGroups: UserGroup[];
    currentUser: UserData | undefined;
    searchParams: {
        page?: string;
        pageSize?: string;
        search?: string;
        group?: string;
    } | undefined;
}
type MutatingOp = 'status';
/**
 * /users — list view. Title block (h1 + subtitle) sits inside the table's
 * header slot alongside the search/filter and Invite button so everything
 * for the page lives in one place. Mirrors the exampleContainer pattern:
 * `tableTitle` is composed by the smart parent and handed to the table.
 */
export default function UsersListUI({ initialUsers, initialGroups, currentUser, searchParams }: UsersListUIProps) {
    throw new Error("public-skeleton: not implemented");
}

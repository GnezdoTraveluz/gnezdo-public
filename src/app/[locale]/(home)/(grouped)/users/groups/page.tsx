import { fetchUserGroups } from '@/api/userGroups/fetchUserGroups';
import { fetchUsers } from '@/api/users/fetchUsers';
import { PAGE_SIZE } from '@/config/general';
import UserGroupsListUI from '@/containers/users/UserGroupsListUI';
import { nonSuperadminQuery } from '@/containers/users/utils/roleFilter';
import { toCanonicalRole } from '@/lib/rbac/roles';
import { getCurrentUser } from '@/services/getCurrentUser';
import { requireRole } from '@/services/requireRole';
import type { UserWithGroupName } from '@/containers/users/types';
export default async function UserGroupsPage({ searchParams }: {
    searchParams: Promise<{
        page: string;
        pageSize: string;
        search: string;
    }>;
}) {
    throw new Error("public-skeleton: not implemented");
}

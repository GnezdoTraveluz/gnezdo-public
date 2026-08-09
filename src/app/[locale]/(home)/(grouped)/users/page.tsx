import { fetchUserGroups } from '@/api/userGroups/fetchUserGroups';
import { fetchUsers } from '@/api/users/fetchUsers';
import { PAGE_SIZE } from '@/config/general';
import UsersListUI from '@/containers/users/UsersListUI';
import { buildGroupFilter, usersScopeClause } from '@/containers/users/utils/roleFilter';
import { toCanonicalRole } from '@/lib/rbac/roles';
import { getCurrentUser } from '@/services/getCurrentUser';
import { requireRole } from '@/services/requireRole';
import type { UserGroup } from '@/api/userGroups/types';
export default async function UsersPage({ searchParams }: {
    searchParams: Promise<{
        page: string;
        pageSize: string;
        search: string;
        group: string;
    }>;
}) {
    throw new Error("public-skeleton: not implemented");
}

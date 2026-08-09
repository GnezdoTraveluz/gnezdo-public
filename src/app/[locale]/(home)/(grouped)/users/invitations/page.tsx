import { fetchInvitations } from '@/api/invitations/fetchInvitations';
import { fetchUserGroups } from '@/api/userGroups/fetchUserGroups';
import { PAGE_SIZE } from '@/config/general';
import InvitationsListUI from '@/containers/users/InvitationsListUI';
import { getCurrentUser } from '@/services/getCurrentUser';
import { requireRole } from '@/services/requireRole';
import type { UserGroup } from '@/api/userGroups/types';
export default async function InvitationsPage({ searchParams }: {
    searchParams: Promise<{
        page: string;
        pageSize: string;
        search: string;
    }>;
}) {
    throw new Error("public-skeleton: not implemented");
}

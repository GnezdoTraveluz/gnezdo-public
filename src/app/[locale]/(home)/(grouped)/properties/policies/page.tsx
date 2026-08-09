// Always render against the freshest data — the list re-fetches on every
// navigation (create, edit-save, refresh) and must not serve a cached SSR
// result that excludes a row the caller just produced.
export const dynamic = 'force-dynamic';
import { fetchPolicies } from '@/api/policies/fetchPolicies';
import { fetchUsers } from '@/api/users/fetchUsers';
import { PAGE_SIZE } from '@/config/general';
import { PoliciesListContainer } from '@/containers/policies/PoliciesListContainer';
import { getCurrentUser } from '@/services/getCurrentUser';
interface PoliciesPageProps {
    searchParams: Promise<{
        page?: string;
        pageSize?: string;
        search?: string;
        createdBy?: string;
    }>;
}
export default async function PoliciesPage({ searchParams }: PoliciesPageProps) {
    throw new Error("public-skeleton: not implemented");
}

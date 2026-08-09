// Always render against the freshest data — the list re-fetches on every
// navigation (create, edit-save, refresh) and must not serve a cached SSR
// result that excludes a row the caller just produced.
export const dynamic = 'force-dynamic';
import { fetchTaxes } from '@/api/taxes/fetchTaxes';
import { fetchUsers } from '@/api/users/fetchUsers';
import { PAGE_SIZE } from '@/config/general';
import { TaxesListContainer } from '@/containers/taxes/TaxesListContainer';
import { getCurrentUser } from '@/services/getCurrentUser';
interface TaxesPageProps {
    searchParams: Promise<{
        page?: string;
        pageSize?: string;
        search?: string;
        createdBy?: string;
    }>;
}
export default async function TaxesPage({ searchParams }: TaxesPageProps) {
    throw new Error("public-skeleton: not implemented");
}

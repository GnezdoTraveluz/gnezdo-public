// Always render against the freshest data — the list re-fetches on every
// navigation (create, edit-save, refresh) and must not serve a cached SSR
// result that excludes a row the caller just produced.
export const dynamic = 'force-dynamic';
import { fetchProperties } from '@/api/properties/fetchProperties';
import { fetchUsers } from '@/api/users/fetchUsers';
import { PROPERTIES_PAGE_SIZE } from '@/config/properties';
import PropertiesUI from '@/containers/properties/PropertiesUI';
import { buildPropertiesQuery, resolvePropertiesScope } from '@/containers/properties/utils/buildPropertiesQuery';
import { parsePropertiesFilters } from '@/containers/properties/utils/parsePropertiesSearchParams';
import { getCurrencyCookie } from '@/services/getCurrencyCookie';
import { getCurrentUser } from '@/services/getCurrentUser';
import { getSelectedPropertyId } from '@/services/getSelectedPropertyId';
interface PropertiesPageProps {
    searchParams: Promise<{
        [key: string]: string;
    }>;
}
/**
 * Server-side route entry — parses the URL via the shared util, builds the
 * query via the same `buildPropertiesQuery` util the client uses (single
 * source of truth), and seeds the container with the parsed values.
 */
export default async function PropertiesPage({ searchParams }: PropertiesPageProps) {
    throw new Error("public-skeleton: not implemented");
}

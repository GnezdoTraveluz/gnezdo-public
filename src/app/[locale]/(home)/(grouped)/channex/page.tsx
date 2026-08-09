import { fetchChannexChannels } from '@/api/channex/fetchChannexChannels';
import { type ChannexChannel } from '@/api/channex/types';
import { fetchProperties } from '@/api/properties/fetchProperties';
import { ChannexUI } from '@/containers/channex/ChannexUI';
import { buildChannexLinkedQuery } from '@/containers/channex/utils/buildChannexLinkedQuery';
import { joinUsersWithChannex } from '@/containers/channex/utils/joinUsersWithChannex';
import { parseChannexSearchParams } from '@/containers/channex/utils/parseChannexSearchParams';
import { toCanonicalRole } from '@/lib/rbac/roles';
import { getCurrentUser } from '@/services/getCurrentUser';
import { requireRole } from '@/services/requireRole';
interface ChannexListPageProps {
    searchParams: Promise<{
        [key: string]: string;
    }>;
}
/**
 * Manager-only landing page for the Channel Manager integration.
 *
 * Server-side work:
 *   1. Role gate (manager + superadmin only — non-staff redirect).
 *   2. Parse `?search=` and `?page=` from the URL.
 *   3. Build the canonical channex-linked query via `buildChannexLinkedQuery`
 *      — strict `$exists + $ne null + $ne ''` filter plus a `$limit: 500`
 *      cap and NO `$skip`. We need the full linked set in one round-trip
 *      because pagination happens client-side on the grouped rows.
 *   4. Group the result by `owner` via `joinUsersWithChannex`. Each row in
 *      `rows` represents one user with at least one linked property;
 *      `rows.length` is the true `total` for client pagination.
 *   5. SSR-fetch the channels list in parallel so the first paint shows
 *      per-property channel badges without an extra client round-trip.
 *
 * Manager and super_admin roles see all linked properties grouped by
 * owner; rows without a populated owner are kept as an orphan owner row
 * rather than silently dropped.
 *
 * The client container is purely presentational from this point on —
 * search filtering happens via server refetch (debounced 300ms),
 * pagination happens client-side on the already-grouped `rows`.
 */
export default async function ChannexListPage({ searchParams }: ChannexListPageProps) {
    throw new Error("public-skeleton: not implemented");
}

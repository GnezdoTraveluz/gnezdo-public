import { notFound, redirect } from 'next/navigation';
import { fetchProperty } from '@/api/properties/fetchProperty';
import { appRoutes } from '@/config/appRoutes';
import { ChannexDetailUI } from '@/containers/channex/ChannexDetailUI';
import { toCanonicalRole } from '@/lib/rbac/roles';
import { getCurrentUser } from '@/services/getCurrentUser';
import { requireRole } from '@/services/requireRole';
interface ChannexDetailPageProps {
    params: Promise<{
        propertyId: string;
    }>;
}
/**
 * Super_admin-only status dashboard for a single property's channel-manager
 * integration. PR-6 of the channex audit plan moved the operator-facing
 * configuration surface to `/bookings/rates` (Bulk Update drawer) and the
 * mapping iframe to `/channex` list page. The detail page is now strictly
 * a debug view: read-only, status-only, super_admin-only.
 *
 * URL is `/channex/[propertyId]` where `propertyId` is the LOCAL property
 * `_id` (not the Channex UUID) — this lets us reuse the existing
 * `fetchProperty(id)` action and read `channexPropertyId` from the result.
 *
 * If the property has no `channexPropertyId`, redirect back to the list with
 * a search-param hint (consumed by the list page in a follow-up).
 */
export default async function ChannexDetailPage({ params }: ChannexDetailPageProps) {
    throw new Error("public-skeleton: not implemented");
}

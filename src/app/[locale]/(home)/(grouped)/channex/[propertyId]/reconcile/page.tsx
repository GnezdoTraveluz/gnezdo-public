import { notFound, redirect } from 'next/navigation';
import { fetchProperty } from '@/api/properties/fetchProperty';
import { appRoutes } from '@/config/appRoutes';
import { ReconcileContainer } from '@/containers/channex/components/ReconcileContainer';
import { toCanonicalRole } from '@/lib/rbac/roles';
import { getCurrentUser } from '@/services/getCurrentUser';
import { requireRole } from '@/services/requireRole';
interface ChannexReconcilePageProps {
    params: Promise<{
        propertyId: string;
    }>;
}
/**
 * Superadmin-only review-and-activate page for a single channel-mapping.
 *
 * Ticket B3: this page sits under `/channex/[propertyId]/reconcile` so the
 * operator-facing activation step can be deep-linked from the channex list
 * and the /channex detail debug view. Same superadmin gate as the existing
 * `/channex/[propertyId]/page.tsx` (canonical owner = super_admin; the
 * reconcile UI is a status-only inspection surface).
 *
 * URL convention: `propertyId` is the local property `_id`; the page fetches
 * the property to read `channexPropertyId`, which the client container uses
 * to look up the mapping row and the 60-day reconcile calendar.
 */
export default async function ChannexReconcilePage({ params }: ChannexReconcilePageProps) {
    throw new Error("public-skeleton: not implemented");
}

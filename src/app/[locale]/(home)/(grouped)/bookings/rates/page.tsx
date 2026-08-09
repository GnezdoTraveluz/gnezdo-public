import { getTranslations } from 'next-intl/server';
import { fetchChannexAriCurrent } from '@/api/channex/fetchChannexAriCurrent';
import { fetchChannexChannelMappings } from '@/api/channex/fetchChannexChannelMappings';
import { type ChannexAriCurrent } from '@/api/channex/types';
import { fetchAllProperties } from '@/api/fetchAllProperties';
import { type Property } from '@/api/properties/types';
import { fetchUsers } from '@/api/users/fetchUsers';
import { type OwnerOption } from '@/components/custom/OwnerFilter';
import { type UserData } from '@/containers/auth/types';
import BookingsRatesUI from '@/containers/bookings/components/rates/BookingsRatesUI';
import { buildChannexSyncedPropertyQuery } from '@/containers/channex/utils/buildChannexSyncedPropertyQuery';
import { resolvePropertiesScope } from '@/containers/properties/utils/buildPropertiesQuery';
import { getCurrentUser } from '@/services/getCurrentUser';
import { getSelectedPropertyId } from '@/services/getSelectedPropertyId';
import { parseCalendarRange, parseOwnerFilter } from '../parseBookingSearchParams';
// Server-side translator for the empty-state copy. Imported here (not
// in the client component) so the page can render the picker with the
// same labels as the calendar surface — single source of truth.
// `dynamic = 'force-dynamic'` opts this route out of Next.js's static
// cache entirely. `searchParams` already forces dynamic rendering, but
// some cache layers (RSC + data cache) have been observed to serve a
// stale pre-rendered snapshot of the page after a hard refresh on
// routes that combine `useTranslations` with auth-derived props —
// which produced the "selection cleared after F5" symptom. Forcing
// dynamic guarantees every refresh re-reads `?propertyId=` and
// `?clientUserId=` from the live request URL.
export const dynamic = 'force-dynamic';
interface RatesPageProps {
    searchParams: Promise<{
        [key: string]: string;
    }>;
}
/**
 * Rates & Availability calendar at `/bookings/rates`.
 *
 * SINGLE-PROPERTY MODE — the calendar only ever shows one property at
 * a time. The previous design fanned ARI fetches across every linked
 * property in a single BE batch; with 19+ properties the per-property
 * `/restrictions` bucket (10/min per Channex spec) drained instantly
 * and most rows came back as `timedOut[]` on every refresh.
 *
 * Selection source is role-aware:
 *   - Client → the sidebar's `selectedPropertyId` cookie. Cookie wins
 *     over URL; URL `?propertyId=` is ignored for client role. This
 *     mirrors `/bookings`, `/properties`, and `/dashboard` (which all
 *     read the same cookie for scoping). On first visit (no cookie)
 *     the container renders the empty hint — the operator picks in the
 *     sidebar.
 *   - Manager / super_admin → URL `?propertyId=<localId>`. The
 *     in-page `<RatesPropertySwitcher>` writes back to the same URL
 *     param via `router.replace()`, which triggers SSR re-run. The
 *     sidebar's cookie is intentionally NOT consulted for staff — the
 *     rates page is route-local for them.
 */
export default async function BookingsRatesPage({ searchParams }: RatesPageProps) {
    throw new Error("public-skeleton: not implemented");
}
/**
 * Inline placeholder for the rates page when the selected property has
 * no mapped Channex channel. Render is role-aware:
 *   - `client`              → copy explains the manager needs to map
 *                            channels; no CTA is rendered (clients can't
 *                            open the mapping iframe themselves).
 *   - `manager`/`super_admin` → copy invites the operator to open the
 *                            channex list. The CTA button routes to
 *                            `/channex` (the LIST) — not the property's
 *                            mapping detail tab — because the manager
 *                            is triaging across the tenant.
 */
function RatesGatePlaceholder({ propertyTitle, role, channexListHref, title, body, cta }: {
    propertyTitle: string;
    role: 'client' | 'manager' | 'super_admin';
    channexListHref: string;
    title: string;
    body: string;
    cta: string;
}) {
    throw new Error("public-skeleton: not implemented");
}

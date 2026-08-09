import { redirect } from 'next/navigation';
import { fetchAllFacilities } from '@/api/facilities/fetchFacilities';
import { fetchProperty } from '@/api/properties/fetchProperty';
import { appRoutes } from '@/config/appRoutes';
import { PropertyFormContainer } from '@/containers/properties/PropertyFormContainer';
import { getCurrentUser } from '@/services/getCurrentUser';
interface PropertyEditPageProps {
    // next-intl passes the active locale + the dynamic route segment.
    // `id` is the unwrapped property id.
    params: Promise<{
        id: string;
        locale: string;
    }>;
}
export default async function PropertyEditPage({ params }: PropertyEditPageProps) {
    throw new Error("public-skeleton: not implemented");
}

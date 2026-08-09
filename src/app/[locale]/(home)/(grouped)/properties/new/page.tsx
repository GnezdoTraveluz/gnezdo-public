import { fetchAllFacilities } from '@/api/facilities/fetchFacilities';
import { PropertyFormContainer } from '@/containers/properties/PropertyFormContainer';
import { getCurrentUser } from '@/services/getCurrentUser';
interface PropertyNewPageProps {
    params: {
        locale: string;
    };
}
export default async function PropertyNewPage({ params: _params }: PropertyNewPageProps) {
    throw new Error("public-skeleton: not implemented");
}

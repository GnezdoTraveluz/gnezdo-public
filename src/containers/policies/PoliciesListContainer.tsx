'use client';
import { debounce } from 'lodash';
import { Loader2, Plus } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { toast } from 'sonner';
import { createPolicy } from '@/api/policies/createPolicy';
import { fetchPolicies } from '@/api/policies/fetchPolicies';
import { removePolicy } from '@/api/policies/removePolicy';
import { updatePolicy } from '@/api/policies/updatePolicy';
import { apiServices } from '@/api/services';
import DataTable from '@/components/data-table';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { PAGE_SIZE } from '@/config/general';
import { PoliciesFilters } from '@/containers/policies/components/PoliciesFilters';
import { getPolicyColumns } from '@/containers/policies/utils/config';
import { PolicyDrawer } from '@/containers/properties/components/form/PolicyDrawer';
import { Can } from '@/lib/rbac/Can';
import { toCanonicalRole } from '@/lib/rbac/roles';
import { useCan } from '@/lib/rbac/useCan';
import feathersClient from '@/services/feathersClient';
import { type FeathersResponse } from '@/types';
import type { Policy, PolicyCreateData } from '@/api/policies/types';
import type { User } from '@/api/users/types';
import type { UserData } from '@/containers/auth/types';
interface PoliciesListContainerProps {
    initialPolicies: FeathersResponse<Policy>;
    initialUsers: User[];
    currentUser?: UserData;
    searchParams: {
        page?: string;
        pageSize?: string;
        search?: string;
        createdBy?: string;
    } | undefined;
}
/**
 * /properties/policies — paginated list. Mirrors the canonical pattern
 * used by `UsersListUI` + `PropertiesUI`:
 *   - SSR seeds `initialPolicies` + `initialUsers` + `searchParams`.
 *   - Client refs/URL-sync/debounced-search/pagination match the same
 *     triplet as the users list.
 *   - Realtime merges via `feathersClient.service('policies')` events
 *     without re-running SSR.
 *   - Mutations call `router.refresh()` so the next navigation re-runs
 *     SSR; if we were on page > 1, we collapse back to page 1 to avoid
 *     landing on an empty page after a row-count change.
 */
export function PoliciesListContainer({ initialPolicies, initialUsers, currentUser, searchParams }: PoliciesListContainerProps) {
    throw new Error("public-skeleton: not implemented");
}

'use client';
import { debounce } from 'lodash';
import { Loader2, Plus } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { toast } from 'sonner';
import { apiServices } from '@/api/services';
import { createTax } from '@/api/taxes/createTax';
import { fetchTaxes } from '@/api/taxes/fetchTaxes';
import { removeTax } from '@/api/taxes/removeTax';
import { updateTax } from '@/api/taxes/updateTax';
import DataTable from '@/components/data-table';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { PAGE_SIZE } from '@/config/general';
import { TaxDrawer } from '@/containers/properties/components/form/TaxDrawer';
import { TaxesFilters } from '@/containers/taxes/components/TaxesFilters';
import { getTaxColumns } from '@/containers/taxes/utils/config';
import { Can } from '@/lib/rbac/Can';
import { toCanonicalRole } from '@/lib/rbac/roles';
import { useCan } from '@/lib/rbac/useCan';
import feathersClient from '@/services/feathersClient';
import { type FeathersResponse } from '@/types';
import type { Tax, TaxCreateData } from '@/api/taxes/types';
import type { User } from '@/api/users/types';
import type { UserData } from '@/containers/auth/types';
interface TaxesListContainerProps {
    initialTaxes: FeathersResponse<Tax>;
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
 * /properties/taxes — paginated list. Mirrors `PoliciesListContainer`
 * 1:1 (which mirrors `UsersListUI`). The Tax title field is top-level
 * (`Tax.title`) so the search filter targets `{ title: { $regex, $options } }`
 * directly instead of the dotted path used by policies.
 */
export function TaxesListContainer({ initialTaxes, initialUsers, currentUser, searchParams }: TaxesListContainerProps) {
    throw new Error("public-skeleton: not implemented");
}

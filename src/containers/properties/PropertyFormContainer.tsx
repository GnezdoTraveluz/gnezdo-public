'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft, CheckCircle2, Loader2, Pencil, RefreshCw, Save, XCircle } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import { useForm, useFormState } from 'react-hook-form';
import { toast } from 'sonner';
import { removeMedia } from '@/api/media/removeMedia';
import { createPolicy } from '@/api/policies/createPolicy';
import { fetchPolicies } from '@/api/policies/fetchPolicies';
import { updatePolicy } from '@/api/policies/updatePolicy';
import { approveProperty } from '@/api/properties/approveProperty';
import { createProperty } from '@/api/properties/createProperty';
import { createPropertyOnChannex } from '@/api/properties/createPropertyOnChannex';
import { syncPropertyWithChannex } from '@/api/properties/syncPropertyWithChannex';
import { updateProperty } from '@/api/properties/updateProperty';
import { createTax } from '@/api/taxes/createTax';
import { fetchTaxes } from '@/api/taxes/fetchTaxes';
import { updateTax } from '@/api/taxes/updateTax';
import { StatusChip, type StatusChipTone } from '@/components/custom/StatusChip';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Form } from '@/components/ui/form';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { appRoutes } from '@/config/appRoutes';
import { useRole } from '@/hooks/useRole';
import { isClient as rbacIsClient, isManager as rbacIsManager, isSuperadmin as rbacIsSuperadmin, toCanonicalRole, type Role } from '@/lib/rbac/roles';
import { can } from '@/lib/rbac/subjects';
import { cn } from '@/lib/utils';
import feathersClient from '@/services/feathersClient';
import uploadFileMultipart from '@/services/handleMultipartUpload';
import { ContentSection } from './components/form/ContentSection';
import { GeneralSection } from './components/form/GeneralSection';
import { LocationSection } from './components/form/LocationSection';
import { PoliciesSection } from './components/form/PoliciesSection';
import { PolicyDrawer } from './components/form/PolicyDrawer';
import { PricingSection } from './components/form/PricingSection';
import { TaxDrawer } from './components/form/TaxDrawer';
import { TaxesSection } from './components/form/TaxesSection';
import { PendingModerationView } from './components/PendingModerationView';
import { useImageOrder } from './hooks/useImageOrder';
import { buildPropertyFormSchema, type PropertyFormValues } from './schemas/propertyFormSchema';
import { computeChannexOutOfSyncSignal } from './utils/channexSyncBadge';
import type { DraftPolicy, DraftTax, ExistingPolicyRef, ExistingTaxRef } from './types';
import type { Facility } from '@/api/facilities/types';
import type { Policy, PolicyCreateData } from '@/api/policies/types';
import type { Property, PropertyStatus } from '@/api/properties/types';
import type { Tax, TaxCreateData } from '@/api/taxes/types';
import type { User } from '@/api/users/types';
import type { OwnerSelectUser } from '@/components/custom/OwnerSelect';
import type { UserData } from '@/containers/auth/types';
interface PropertyFormContainerProps {
    mode: 'create' | 'edit';
    initialProperty?: Property;
    facilities: Facility[];
    currentUser?: UserData;
}
let localIdCounter = 0;
const nextLocalId = () => `local-${Date.now()}-${localIdCounter++}`;
/**
 * Maps the backend's `moderationStatus` enum onto the canonical
 * `StatusChipTone`. Single source of truth — the editor chrome, the
 * properties list badges, and (future) the dashboard all read this
 * mapping so a "pending" chip is one chip everywhere.
 */
function moderationTone(status: Property['moderationStatus'] | undefined): StatusChipTone | null {
    throw new Error("public-skeleton: not implemented");
}
/**
 * Truncate a long filename for surfacing in toasts / aria-labels.
 * Keeps the extension visible when room allows — operators paste
 * screenshots from Downloads and we want to spot the bad file
 * quickly without the toast overflowing the viewport.
 */
function truncateFileName(name: string, maxLen = 40): string {
    throw new Error("public-skeleton: not implemented");
}
/** Reused default block — single source of truth for the empty-create
 *  defaults and the seeded edit defaults whenever a value is missing. */
const DEFAULT_ROOM_CONFIG: NonNullable<PropertyFormValues['settings']['roomConfig']> = {
    rooms: 1,
    adultOccupancy: 2,
    childOccupancy: 0
};
function buildDefaultValues(initialProperty?: Property, currentUser?: UserData): PropertyFormValues {
    throw new Error("public-skeleton: not implemented");
}
/**
 * Smart container for property create/edit. Owns the RHF form, draft
 * policies/taxes (created via drawers, persisted only at submit time),
 * image state (existing + pending local files), and submit/delete
 * orchestration. Sub-components under `./components/form` are stateless.
 */
export function PropertyFormContainer({ mode, initialProperty, facilities, currentUser }: PropertyFormContainerProps) {
    throw new Error("public-skeleton: not implemented");
}

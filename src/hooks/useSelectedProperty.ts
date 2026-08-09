'use client';
import { useRouter } from 'next/navigation';
import { useCallback, useTransition } from 'react';
import { clearSelectedPropertyId, setSelectedPropertyId } from '@/services/setSelectedPropertyId';
interface UseSelectedPropertyReturn {
    /**
     * Set a new propertyId and trigger a full SSR refresh so every server
     * component re-runs with the new value (mirrors `useCurrencyRefresh`).
     */
    pick: (propertyId: string) => Promise<void>;
    /**
     * Clear the `selectedPropertyId` cookie (back to "All Properties") and
     * trigger a full SSR refresh. Used by the sidebar switcher's
     * "All Properties" entry — without this, picking a property was
     * permanent until the cookie expired.
     */
    clear: () => Promise<void>;
    /** True while the cookie write + router.refresh() is in flight. */
    isPending: boolean;
}
/**
 * Client hook for writing the `selectedPropertyId` cookie and triggering an
 * SSR refresh. The cookie is the single source of truth across SSR pages;
 * there is no React Context because no descendant needs to react to the
 * change before SSR re-fetches.
 */
export function useSelectedProperty(): UseSelectedPropertyReturn {
    throw new Error("public-skeleton: not implemented");
}

'use client';
import { RefreshCw } from 'lucide-react';
import { type ReactNode, useEffect, useState } from 'react';
import { toast } from 'sonner';
import { createChannexMappingToken } from '@/api/channex/createChannexMappingToken';
import { fetchChannexChannelMappings } from '@/api/channex/fetchChannexChannelMappings';
import { setChannexMappingOtaStatus } from '@/api/channex/setChannexMappingOtaStatus';
import { type ChannexChannelMapping, type ChannexOtaAccountStatus } from '@/api/channex/types';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { useChannexTranslations } from '@/hooks/useTranslations';
import { cn } from '@/lib/utils';
interface ChannexMappingDialogProps {
    /**
     * The Channex UUID (i.e. `property.channexPropertyId`), NOT the local
     * Mongo `_id`. The mapping-token endpoint resolves RBAC + group
     * membership against this UUID.
     */
    propertyId: string;
    /** Property title — shown in the dialog header so the operator can confirm which property they're editing. */
    propertyTitle: string;
    /** Trigger element (typically a `<Button>` wrapped via `<DialogTrigger asChild>`). */
    children: ReactNode;
    /**
     * Fires when the dialog transitions from open to closed (any reason —
     * persona cancel, post-iframe close, escape, overlay click). Parents
     * wire this to their channels / mappings refetch. See
     * `.claude/rules/channex-mapping-dialog-refetch.md`.
     */
    onMappingClosed?: () => void;
}
type Persona = Exclude<ChannexOtaAccountStatus, 'unknown'> | 'unknown';
/** localStorage key prefix for the persona stashed before the iframe step. */
const PERSONA_STORAGE_PREFIX = 'channex_persona:';
/** Read a previously-stashed persona from localStorage. Returns `null` when
 *  the entry is missing or malformed. SSR-safe (returns null when `window`
 *  is unavailable). */
const readStoredPersona = (channexPropertyId: string): Persona | null => {
    throw new Error("public-skeleton: not implemented");
};
/**
 * Reusable "Connect Channels" dialog with the Channex mapping iframe.
 *
 * Extracted from `MappingTab` (`src/containers/channex/components/tabs/MappingTab.tsx`)
 * so the /channex list page can open the same iframe inline from the
 * "See config" button without navigating to /channex/[propertyId].
 *
 * Token lifecycle:
 *   - On open → POST /channex/mapping-token → store iframeUrl.
 *   - Every 90 min while open → refresh the token defensively. Channex
 *     one-time tokens expire in ~2h but the iframe URL is short-lived;
 *     refresh avoids the user hitting a stale URL after a long session.
 *   - On close → keep the URL cached (rarely re-opened in same session).
 *
 * **Persona step (Ticket B2)**: before the iframe opens we collect
 * `otaAccountStatus` (`'new' | 'existing' | 'unknown'`). The persona is
 * stashed in localStorage under `channex_persona:<channexPropertyId>` so a
 * later webhook merge or detail-page load can backfill the BE mapping row.
 *
 * Iframe sizing: h-[80vh] min-h-[640px] — replaces the previous h-[600px]
 * which was too small on laptop screens (600px on a 1080p display = 56% of
 * viewport, not enough for the mapping UI). 80vh on a typical laptop fills
 * the viewport properly; the floor of 640px keeps it usable on shorter
 * windows.
 */
export function ChannexMappingDialog({ propertyId, propertyTitle, children, onMappingClosed }: ChannexMappingDialogProps) {
    throw new Error("public-skeleton: not implemented");
}

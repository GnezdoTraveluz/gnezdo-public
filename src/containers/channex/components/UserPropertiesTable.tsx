'use client';
import { Activity } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { fetchChannexChannelMappings } from '@/api/channex/fetchChannexChannelMappings';
import { type ChannexChannel, type ChannexChannelMapping } from '@/api/channex/types';
import { type Property } from '@/api/properties/types';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { appRoutes } from '@/config/appRoutes';
import { getChannelLabel } from '@/config/channels.config';
import { useChannexTranslations, useTranslations } from '@/hooks/useTranslations';
import { Can } from '@/lib/rbac/Can';
import { isManager as isManagerRole, isSuperadmin as isSuperadminRole, type Role } from '@/lib/rbac/roles';
import { relativeTime } from '../utils/relativeTime';
import { ChannelLogo } from './ChannelLogo';
import { ChannexMappingDialog } from './ChannexMappingDialog';
import { MappingActivationChip } from './MappingActivationChip';
interface UserPropertiesTableProps {
    properties: Property[];
    /** All channels visible on this channex list page — filtered per-property for the new column. */
    channels: ChannexChannel[];
    /** SSR-resolved role; avoids action flicker while client auth state loads. */
    role: Role;
    /** Local property id from `?propertyId=` deep-link. When set
     *  AND `hintAction` is `openConfig`, the matching row receives
     *  a "spotlight" treatment (brighter background + a subtle
     *  accent ring), the rest of the rows fade out, and the
     *  matching "Open config" button gets a 4 s pulse animation
     *  + auto-focus. Empty string when no deep-link. */
    hintPropertyId?: string;
    /** Deep-link action. Today only `openConfig` triggers a
     *  hint. Empty string when no deep-link. */
    hintAction?: string;
    /**
     * Fires when a nested `<ChannexMappingDialog>` closes (any reason).
     * Forwarded from the parent so the channels list can refetch.
     * See `.claude/rules/channex-mapping-dialog-refetch.md`.
     */
    onMappingClosed?: () => void;
    mappingsRefreshKey?: number;
}
/**
 * Nested table rendered inside an expanded user row.
 *
 * "See config" now opens the Channex mapping dialog inline (previously
 * routed to /channex/[propertyId]). The /channex detail page is still
 * available via direct deep-link — only the list-page action was
 * simplified to a single-click iframe open.
 *
 * The connected-channels column shows per-property badges sourced from the
 * `channels` prop (lifted-state cache in ChannexUI; see Step 5 of the
 * plan). Filter is `c.propertyIds?.includes(p.channexPropertyId)` — matches
 * the same predicate the MappingTab uses for its own channels table.
 */
export function UserPropertiesTable({ properties, channels, role, hintPropertyId = '', hintAction = '', onMappingClosed, mappingsRefreshKey }: UserPropertiesTableProps) {
    throw new Error("public-skeleton: not implemented");
}

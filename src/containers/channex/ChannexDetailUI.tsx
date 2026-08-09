'use client';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { appRoutes } from '@/config/appRoutes';
import { useChannexTranslations } from '@/hooks/useTranslations';
import { isSuperadmin, type Role } from '@/lib/rbac/roles';
import { MappingTab } from './components/tabs/MappingTab';
import { RatePlansTab } from './components/tabs/RatePlansTab';
import { RoomTypesTab } from './components/tabs/RoomTypesTab';
import { RulesTab } from './components/tabs/RulesTab';
import { TasksTab } from './components/tabs/TasksTab';
import { CHANNEX_TABS, type TabKey } from './types';
interface ChannexDetailUIProps {
    /** Local property record (loaded server-side). */
    property: {
        _id: string;
        title: string;
        city?: string;
        channexPropertyId?: string;
    };
    /** SSR-resolved role used for stable tab visibility on first paint. */
    role: Role;
}
/**
 * Detail page container — composes the 6 standard tabs and wires URL
 * `?tab=` sync. The full reconcile (manager-only) action moved to the
 * Rates & Availability page, where it operationally belongs.
 *
 * Tab switching uses `router.replace` with a shallow URL update so Next.js
 * doesn't refetch server data (the page-level fetch already resolved and
 * each tab holds its own state).
 */
export function ChannexDetailUI({ property, role }: ChannexDetailUIProps) {
    throw new Error("public-skeleton: not implemented");
}

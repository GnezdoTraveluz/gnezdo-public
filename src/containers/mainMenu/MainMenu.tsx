'use client';
import { ChevronRight } from 'lucide-react';
import * as React from 'react';
import { LinkHint } from '@/components/custom/LinkHint';
import { Logo } from '@/components/custom/Logo';
import { PropertySwitcher } from '@/components/custom/property-switcher';
import { NavSecondary } from '@/components/nav-secondary';
import { NavUser } from '@/components/nav-user';
import { Badge } from '@/components/ui/badge';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarMenuSub, SidebarMenuSubButton, SidebarMenuSubItem, SidebarRail, useSidebar } from '@/components/ui/sidebar';
import { useLocale } from '@/hooks/useLocale';
import { useMainMenuTranslations, useTranslations } from '@/hooks/useTranslations';
import { Link, usePathname } from '@/lib/navigation';
import { toCanonicalRole } from '@/lib/rbac/roles';
import { cn } from '@/lib/utils';
import { type UserData } from '../auth/types';
import { clientMenuItems, managerMenuItems } from './constants';
import { usePropertiesForSwitcher } from './hooks/usePropertiesForSwitcher';
interface MainMenuProps extends React.ComponentProps<typeof Sidebar> {
    currentUser: UserData;
    /** Active property id from the `selectedPropertyId` cookie (read
     *  server-side in `(home)/layout.tsx` — cheap, no BE call). */
    selectedPropertyId?: string;
}
interface RawMenuItem {
    title: string;
    icon: React.ComponentType<{
        className?: string;
    }>;
    url?: string;
    subItems?: {
        title: string;
        icon: React.ComponentType<{
            className?: string;
        }>;
        url: string;
    }[];
    disabled?: boolean;
    /** Translation key under the `common` namespace used to label a
     *  "coming soon" / beta badge next to the item (e.g. `'soon'`). */
    badgeKey?: string;
}
export function MainMenu({ currentUser, selectedPropertyId, ...props }: MainMenuProps) {
    throw new Error("public-skeleton: not implemented");
}

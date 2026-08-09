import { type LucideIcon } from 'lucide-react';
import * as React from 'react';
import { Badge } from '@/components/ui/badge';
import { SidebarGroup, SidebarGroupContent, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { useTranslations } from '@/hooks/useTranslations';
import { cn } from '@/lib/utils';
export interface NavSecondaryItem {
    title: string;
    url: string;
    icon: LucideIcon;
    /** When true, the item is rendered disabled (no navigation, dimmed). */
    disabled?: boolean;
    /** Translation key under the `common` namespace used to label a
     *  "coming soon" / beta badge next to the item (e.g. `'soon'`). */
    badgeKey?: string;
}
export function NavSecondary({ items, ...props }: {
    items: NavSecondaryItem[];
} & React.ComponentPropsWithoutRef<typeof SidebarGroup>) {
    throw new Error("public-skeleton: not implemented");
}

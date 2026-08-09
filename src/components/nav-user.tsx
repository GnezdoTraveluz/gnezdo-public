'use client';
import { ChevronsUpDown, LogOut, UserPen } from 'lucide-react';
import { LogoutConfirmDialog } from '@/components/custom/LogoutConfirmDialog';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar } from '@/components/ui/sidebar';
import { appRoutes } from '@/config/appRoutes';
import { useMainMenuTranslations, useTranslations } from '@/hooks/useTranslations';
import { useRouter } from '@/lib/navigation';
import { signOut } from '@/services/signOut';
export function NavUser({ user }: {
    user: {
        name: string;
        email?: string;
        avatar: string;
        role?: string;
    };
}) {
    throw new Error("public-skeleton: not implemented");
}

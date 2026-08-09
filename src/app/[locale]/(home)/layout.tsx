export const dynamic = 'force-dynamic';
import { redirect } from 'next/navigation';
import React from 'react';
import { OfflineNotice } from '@/components/custom/OfflineNotice';
import { PWAUpdateToast } from '@/components/custom/PWAUpdateToast';
import { TopbarActions } from '@/components/custom/TopbarActions';
import { OfflineOverlay } from '@/components/OfflineOverlay';
import TopbarBreadcrumb from '@/components/topbar-breadcrumb';
import { SidebarInset, SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { BottomNav } from '@/containers/mainMenu/components/BottomNav';
import { QuickActionsFab } from '@/containers/mainMenu/components/QuickActionsFab';
import { MainMenu } from '@/containers/mainMenu/MainMenu';
import { CurrencyProviders } from '@/providers/currency-providers';
import { MeProvider } from '@/providers/MeProvider';
import { getCurrencyCookie } from '@/services/getCurrencyCookie';
import { getCurrentUser } from '@/services/getCurrentUser';
import { getSelectedPropertyId } from '@/services/getSelectedPropertyId';
export default async function HomeLayout({ children }: {
    children: React.ReactNode;
}) {
    throw new Error("public-skeleton: not implemented");
}

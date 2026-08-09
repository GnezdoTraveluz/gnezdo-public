'use client';
import { useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useMemo, useRef } from 'react';
import { toast } from 'sonner';
import { apiServices } from '@/api/services';
import { RESOLVED_PERIODS, type PeriodValue } from '@/components/custom/charts/PeriodSwitcher';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { periodLabel } from '@/containers/dashboard/utils/periodLabel';
import { useCurrencyRefresh } from '@/hooks/useCurrencyRefresh';
import { useFxRates } from '@/hooks/useFxRates';
import { useTranslations } from '@/hooks/useTranslations';
import { usePathname, useRouter as useNavRouter } from '@/i18n/navigation';
import feathersClient from '@/services/feathersClient';
import { ChannelsTab } from './components/ChannelsTab';
import { GuestsTab } from './components/GuestsTab';
import { OverviewTab } from './components/OverviewTab';
import { PropertiesTab } from './components/PropertiesTab';
import { ReportsHeader } from './components/ReportsHeader';
import { REPORTS_TABS, type ReportsInitialData, type ReportsTab } from './types';
import { exportReports } from './utils/exportReports';
const REFRESH_DEBOUNCE_MS = 800;
interface ReportsContainerProps {
    initialData: ReportsInitialData;
    locale: string;
    /**
     * Currency the user selected in the topbar switcher — already applied
     * to the SSR fetcher params. Forwarded to the tab widgets so KPI cards
     * format with the user's display currency rather than the per-row
     * `currency` from the data, which kept the same symbol when the user
     * changed display currency.
     */
    displayCurrency: string;
    /**
     * Canonical period value resolved in page.tsx via `resolvePeriod`.
     * Used as the initial SSR seed; client-side period switching is URL-driven.
     */
    period: PeriodValue;
    /** ISO-date string (yyyy-MM-dd) for custom-range start, if period=custom. */
    startDate?: string;
    /** ISO-date string (yyyy-MM-dd) for custom-range end, if period=custom. */
    endDate?: string;
    /** Role of the current user for export context. */
    viewerRole: string;
    /** Property scope (propertyId) for export context, null for all properties. */
    propertyScope: string | null;
}
/**
 * Reports container — mirrors DashboardContainer's SSR + controlled-props
 * pattern. Tab state is URL-backed (`?tab=`) so a colleague can deep-link
 * `/reports?tab=channels&period=last_3_months` and land on the exact view.
 * Real-time: any booking event triggers a debounced `router.refresh()` so
 * the RSC re-runs all four `tolerant()` fetchers.
 */
export function ReportsContainer({ initialData, locale, displayCurrency, period: periodProp, startDate: startDateProp, endDate: endDateProp, viewerRole, propertyScope }: ReportsContainerProps) {
    throw new Error("public-skeleton: not implemented");
}

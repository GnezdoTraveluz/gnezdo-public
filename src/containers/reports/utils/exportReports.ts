import { toast } from 'sonner';
import * as XLSX from 'xlsx-js-style';
import { buildReportsWorkbook } from './buildReportsWorkbook';
import type { ReportsInitialData, ReportsTab } from '../types';
import type { FxRates } from '@/api/dashboard/getFxRates';
import type { useTranslations } from 'next-intl';
type ReportsT = ReturnType<typeof useTranslations<'reports'>>;
export interface ExportContext {
    period: string;
    /**
     * Localized human-readable label for the period (e.g. "Last 7 days",
     * "Последние 7 дней"). Threaded through the workbook builder so every
     * caption cell, per-row period column, and the filename slug use the
     * user's selected language instead of the raw `period` key.
     * Optional — falls back to `period` in the workbook builder.
     */
    periodLabel?: string;
    startDate?: string;
    endDate?: string;
    currency: string;
    locale: string;
    viewerRole: string;
    propertyScope: string | null;
    bookingsTotal?: number;
    bookingsExported?: number;
    bookingsTruncated?: boolean;
}
export interface ExportParams {
    exportContext: ExportContext;
    activeTab: ReportsTab;
    initialData: ReportsInitialData;
    locale?: string;
    t?: ReportsT;
    /** FX rates (rates-to-UZS) used to convert native-currency amounts into the
     *  export's target currency. When omitted, the exporter falls back to native
     *  amounts (preserves existing test behaviour). */
    fxRates?: FxRates;
}
/**
 * Orchestrates workbook building and browser download.
 * Delegates workbook construction to `buildReportsWorkbook` (pure, side-effect free).
 */
export function exportReports(params: ExportParams): void {
    throw new Error("public-skeleton: not implemented");
}

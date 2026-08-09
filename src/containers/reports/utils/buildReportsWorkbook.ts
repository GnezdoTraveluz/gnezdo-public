import * as XLSX from 'xlsx-js-style';
import type { ReportsInitialData, ReportsTab } from '../types';
import type { ExportContext } from './exportReports';
import type { FxRates } from '@/api/dashboard/getFxRates';
import type { BookingListData, BookingListItem, ChannelReportRow, CurrencyAmount, GuestReport, PropertyReportRow, RevenueReport } from '@/api/dashboard/types';
/* -------------------------------------------------------------------------- */
/* Translator type & defaults                                                  */
/* -------------------------------------------------------------------------- */
type Translator = (key: string, params?: Record<string, string | number>) => string;
function defaultTranslator(key: string, params?: Record<string, string | number>): string {
    throw new Error("public-skeleton: not implemented");
}
/* -------------------------------------------------------------------------- */
/* Locale-aware format constants                                               */
/* -------------------------------------------------------------------------- */
interface Fmts {
    money: string;
    percent: string;
    date: string;
    integer: string;
}
function localizedFmts(locale: string): Fmts {
    throw new Error("public-skeleton: not implemented");
}
/* -------------------------------------------------------------------------- */
/* Format helpers                                                              */
/* -------------------------------------------------------------------------- */
// Excel serial-number epoch (1900-01-01 is serial 1). Matches the value used
// by SheetJS / xlsx-js-style internally so cells written as `t: 'n'` with a
// date format string render correctly in Excel.
const EXCEL_EPOCH_MS = Date.UTC(1899, 11, 30);
/**
 * Convert a date string / epoch-ms number to an Excel serial day number.
 *
 * xlsx-js-style sometimes silently drops the date format on `t: 'd'` cells
 * during serialisation, so we emit dates as `t: 'n'` with a numeric `z`
 * format — Excel then renders the serial as a date. Returns `undefined`
 * when the input is missing / unparseable.
 */
function toExcelDate(value: string | number | undefined | null): number | undefined {
    throw new Error("public-skeleton: not implemented");
}
/**
 * Safe numeric coercion — converts NaN/Infinity to `null` so the workbook
 * never emits `"NaN"` / `"Infinity"` cells (Excel shows them as text and
 * downstream consumers choke on them). Kept as a utility for future callers;
 * the cell-write loop in `buildDataSheet` already applies the equivalent
 * in-line coercion.
 */
function safeNumber(value: unknown): number | null {
    throw new Error("public-skeleton: not implemented");
}
// Suppress unused-helper warning when the function has no current callers.
void safeNumber;
function pctFraction(value: unknown): number | undefined {
    throw new Error("public-skeleton: not implemented");
}
/**
 * Convert a native-currency amount into the target display currency using the
 * rates-to-UZS table the FE already exposes via `useFxRates`. Mirrors the
 * backend `buildConversionRatios` formula (ratio = rateFrom / rateTo).
 * Returns `null` when the conversion cannot be performed — callers should fall
 * back to the raw native amount in that case so we never emit a bogus number.
 */
function convertToDisplay(amount: number, from: string | undefined, to: string, rates: FxRates | undefined): number | null {
    throw new Error("public-skeleton: not implemented");
}
/* -------------------------------------------------------------------------- */
/* Range resolution                                                            */
/* -------------------------------------------------------------------------- */
function resolveExportRange(initialData: ReportsInitialData, exportContext: ExportContext): {
    startMs: number;
    endMs: number;
    startIso: string;
    endIso: string;
    source: 'meta' | 'context' | 'fallback';
} {
    throw new Error("public-skeleton: not implemented");
}
/* -------------------------------------------------------------------------- */
/* Sheet decoration helpers                                                    */
/* -------------------------------------------------------------------------- */
/**
 * Merge-add caption row at the top of a worksheet that already has its data
 * rows starting at row 1 (via json_to_sheet).  Shifts the existing data rows
 * down by 2 so the layout becomes:
 *   Row 1 (A1): merged period caption
 *   Row 2:     blank
 *   Row 3+:    original data rows (header at 3, data from 4 onward)
 */
function addMergedCaption(ws: XLSX.WorkSheet, caption: string, nCols: number, totalRows: number): void {
    throw new Error("public-skeleton: not implemented");
}
function applyHeaderStyle(ws: XLSX.WorkSheet, nCols: number): void {
    throw new Error("public-skeleton: not implemented");
}
/**
 * Set a row height by *densifying* the `!rows` array. Assigning `!rows[i]` at
 * arbitrary indices produces a sparse array — when xlsx-js-style emits the
 * workbook, sparse `!rows` entries can render invalid row metadata in Excel,
 * which surfaces as the "found a problem with some content" recovery prompt.
 */
function setRowHeight(ws: XLSX.WorkSheet, rowIdx: number, hpt: number): void {
    throw new Error("public-skeleton: not implemented");
}
function applyBandedRows(ws: XLSX.WorkSheet, nCols: number, nDataRows: number): void {
    throw new Error("public-skeleton: not implemented");
}
function finalizeSheet(ws: XLSX.WorkSheet, nCols: number, nDataRows: number): void {
    throw new Error("public-skeleton: not implemented");
}
/* -------------------------------------------------------------------------- */
/* Column width helper                                                         */
/* -------------------------------------------------------------------------- */
function computeColWidths(headers: string[], rows: Record<string, unknown>[], maxWidth = 60, minWidth = 12): number[] {
    throw new Error("public-skeleton: not implemented");
}
/* -------------------------------------------------------------------------- */
/* Helpers                                                                     */
/* -------------------------------------------------------------------------- */
function safeNum(v: number | null | undefined): number | null {
    throw new Error("public-skeleton: not implemented");
}
/** Apply delta font color convention: positive=green, negative=red.
 *  For "lower-is-better" (cancellation, no-show), pass invert=true. */
function applyDeltaColor(cell: XLSX.CellObject | undefined, value: unknown, invert = false): void {
    throw new Error("public-skeleton: not implemented");
}
/**
 * Emit a single row for a revenue source, using the user's selected display
 * currency. When the backend provides `currencyDisplay` (its pre-converted
 * aggregate) it is used directly; otherwise the matching native bucket is
 * used as a last-resort. Native-currency breakdowns are intentionally NOT
 * emitted — the export surfaces a single converted figure per source.
 */
function emitCurrencyRows(base: Record<string, unknown>, revenues: CurrencyAmount[] | undefined, displayCurrency: string, transform: (row: Record<string, unknown>, amount: number, currency: string) => Record<string, unknown>, currencyDisplay?: {
    currency: string;
    amount: number;
}): Record<string, unknown>[] {
    throw new Error("public-skeleton: not implemented");
}
/* -------------------------------------------------------------------------- */
/* Sheet builders                                                              */
/* -------------------------------------------------------------------------- */
function buildMetadata(params: {
    periodKey: string;
    periodLabel: string;
    computedStartDate: string;
    computedEndDate: string;
    currency: string;
    locale: string;
    generatedAt: string;
    activeTab: ReportsTab;
    viewerRole: string;
    propertyId: string | null;
    bookingsTotal?: number;
    bookingsExported?: number;
    bookingsTruncated?: boolean;
    t: Translator;
}): XLSX.WorkSheet {
    throw new Error("public-skeleton: not implemented");
}
/**
 * Build a data sheet with the standard layout:
 *   Row 1: merged period caption
 *   Row 2: blank
 *   Row 3: column headers (bold + light-grey fill)
 *   Row 4+: data rows (even rows banded)
 *
 * `headerRow` is the array of display strings for the header row.
 * `dataRows` is the array of row objects (one per data row).
 * `headerKeys` (optional) are the camelCase data keys for object lookup;
 * when omitted the header display strings are used as keys (legacy behaviour).
 */
function buildDataSheet(headerRow: string[], dataRows: Record<string, unknown>[], periodCaption: string, fmts?: Fmts, configure?: (ws: XLSX.WorkSheet, nDataRows: number) => void, headerKeys?: string[]): XLSX.WorkSheet {
    throw new Error("public-skeleton: not implemented");
}
function buildSummaryKPIs(params: {
    periodKey: string;
    periodLabel: string;
    computedStartDate: string;
    computedEndDate: string;
    revenueReport: RevenueReport | null;
    currency: string;
    t: Translator;
    fmts: Fmts;
}): XLSX.WorkSheet {
    throw new Error("public-skeleton: not implemented");
}
/**
 * Build Daily Revenue sheet with per-bucket rows:
 * Columns: Date | Source | Property | Guest | Amount | Currency |
 *          Bookings | Lead Days | Status | Channel | Period Key
 *
 * Emits one row per booking in the period (most informative).
 * Zero-revenue cancellations included; zero-revenue/no-booking days from dailyData are skipped.
 */
function buildDailyRevenue(params: {
    periodKey: string;
    periodLabel: string;
    computedStartDate: string;
    computedEndDate: string;
    revenueReport: RevenueReport | null;
    bookingsList: BookingListData | null;
    currency: string;
    t: Translator;
    fmts: Fmts;
    fxRates?: FxRates;
}): XLSX.WorkSheet {
    throw new Error("public-skeleton: not implemented");
}
function buildByChannel(params: {
    periodKey: string;
    periodLabel: string;
    computedStartDate: string;
    computedEndDate: string;
    rows: ChannelReportRow[] | null;
    currency: string;
    t: Translator;
    fmts: Fmts;
}): XLSX.WorkSheet {
    throw new Error("public-skeleton: not implemented");
}
function buildByProperty(params: {
    periodKey: string;
    periodLabel: string;
    computedStartDate: string;
    computedEndDate: string;
    rows: PropertyReportRow[] | null;
    currency: string;
    t: Translator;
    fmts: Fmts;
}): XLSX.WorkSheet {
    throw new Error("public-skeleton: not implemented");
}
function buildByGuestSegment(params: {
    periodKey: string;
    periodLabel: string;
    computedStartDate: string;
    computedEndDate: string;
    guestReport: GuestReport | null;
    t: Translator;
}): XLSX.WorkSheet {
    throw new Error("public-skeleton: not implemented");
}
function buildTopGuests(params: {
    periodKey: string;
    periodLabel: string;
    computedStartDate: string;
    computedEndDate: string;
    guestReport: GuestReport | null;
    t: Translator;
    fmts: Fmts;
}): XLSX.WorkSheet {
    throw new Error("public-skeleton: not implemented");
}
function buildBookings(params: {
    periodKey: string;
    periodLabel: string;
    computedStartDate: string;
    computedEndDate: string;
    bookingsList: BookingListData | null;
    currency: string;
    t: Translator;
    fmts: Fmts;
    fxRates?: FxRates;
}): XLSX.WorkSheet {
    throw new Error("public-skeleton: not implemented");
}
/* -------------------------------------------------------------------------- */
/* Public API                                                                  */
/* -------------------------------------------------------------------------- */
export interface BuildReportsWorkbookParams {
    activeTab: ReportsTab;
    initialData: ReportsInitialData;
    exportContext: ExportContext;
    locale: string;
    periodKey: string;
    /**
     * Human-readable, localized label for the period (e.g. "Last 7 days",
     * "Последние 7 дней"). Used in:
     *   - every sheet's merged caption (the `{key}` placeholder in
     *     `reports.export_period_caption`)
     *   - the per-row `periodKey` column (cell values become localized; the
     *     column header is unchanged for back-compat with downstream tooling)
     *   - the metadata sheet (added as a `periodLabel` row alongside the raw
     *     `periodKey`)
     *   - the filename slug
     * Falls back to `periodKey` when the caller doesn't pre-resolve the label
     * (kept for back-compat with existing tests).
     */
    periodLabel?: string;
    generatedAt: string;
    viewerRole: string;
    /** FX rates (rates-to-UZS) for converting native-currency amounts to the
     *  export target currency. Omit to emit raw native amounts. */
    fxRates?: FxRates;
    /** Translator function; falls back to identity function when omitted. */
    t?: (key: string) => string;
}
export function buildReportsWorkbook(params: BuildReportsWorkbookParams): {
    filename: string;
    workbook: XLSX.WorkBook;
} {
    throw new Error("public-skeleton: not implemented");
}
/**
 * Slugify a localized period label for filesystem-safe filenames.
 * Restricts to ASCII (digits + Latin letters) so non-Latin scripts
 * (Cyrillic, etc.) collapse to `_` and the filename works on every OS.
 * The dates + tab in the same filename still disambiguate files.
 */
function slugifyPeriod(label: string): string {
    throw new Error("public-skeleton: not implemented");
}

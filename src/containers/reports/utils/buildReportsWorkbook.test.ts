import * as XLSX from 'xlsx-js-style';
import { describe, expect, it } from 'vitest';
import { buildReportsWorkbook } from './buildReportsWorkbook';
// ── Minimal mock data factories ──────────────────────────────────────────────────
const BASE_EXPORT_CONTEXT = {
    period: 'last30days',
    currency: 'USD',
    locale: 'en',
    viewerRole: 'client',
    propertyScope: null,
    bookingsTotal: 150,
    bookingsExported: 100,
    bookingsTruncated: true
};
/** Embeds meta with startDate/endDate so resolveExportRange finds them. */
function makeInitialData(overrides = {}) {
    throw new Error("public-skeleton: not implemented");
}
/** Build a minimal meta object with ISO date range. */
function makeMeta(startISO = '2026-06-23', endISO = '2026-07-22') {
    throw new Error("public-skeleton: not implemented");
}
// ── Shared translator (all tests use English) ───────────────────────────────────
const EN_T: (key: string, params?: Record<string, string | number>) => string = (key, params) => {
    throw new Error("public-skeleton: not implemented");
};
// ── Helpers ───────────────────────────────────────────────────────────────────
function sheetNames(wb: import('xlsx-js-style').WorkBook): string[] {
    throw new Error("public-skeleton: not implemented");
}
/**
 * Find a sheet in the workbook by name.
 * When `t` is not provided to buildReportsWorkbook, sheet names are i18n keys
 * (e.g. 'export_sheet_summary_kpis'). This function matches individual words
 * from `name` against sheet names so tests can use readable English names.
 */
function findSheet(wb: import('xlsx-js-style').WorkBook, name: string): import('xlsx-js-style').WorkSheet | undefined {
    throw new Error("public-skeleton: not implemented");
}
function ws(wb: import('xlsx-js-style').WorkBook, name: string): import('xlsx-js-style').WorkSheet {
    throw new Error("public-skeleton: not implemented");
}
/**
 * Access a specific cell value from a worksheet.
 * Rows are 1-indexed for the sheet (row 1 = caption, row 2 = blank, row 3 = headers, row 4+ = data).
 */
function cell(ws: import('xlsx-js-style').WorkSheet, addr: string): unknown {
    throw new Error("public-skeleton: not implemented");
}
/**
 * Get data rows from a data sheet that uses the standard layout:
 * Row 1: merged period caption
 * Row 2: blank
 * Row 3: column headers (bold + grey fill)
 * Row 4+: data rows (banded)
 *
 * Returns { headerRow, dataRows } where each row is an object keyed by column letter.
 */
function parseDataSheet(ws: import('xlsx-js-style').WorkSheet): {
    caption: string;
    merges: import('xlsx-js-style').Range[];
    headerRow: Record<string, unknown>;
    dataRows: Record<string, unknown>[];
} {
    throw new Error("public-skeleton: not implemented");
}
/** Get data rows using column-letter keys. */
function getDataRows(ws: import('xlsx-js-style').WorkSheet): Record<string, unknown>[] {
    throw new Error("public-skeleton: not implemented");
}
/**
 * Get metadata sheet from workbook (handles both 'Metadata' and i18n key names).
 */
function metaRows(wb: import('xlsx-js-style').WorkBook): Record<string, unknown>[] {
    throw new Error("public-skeleton: not implemented");
}
// ── Tests ─────────────────────────────────────────────────────────────────────
describe('buildReportsWorkbook', () => {
    throw new Error("public-skeleton: not implemented");
});

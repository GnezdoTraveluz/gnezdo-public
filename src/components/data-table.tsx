'use client';
import { ArrowDown, ArrowUp, ArrowUpDown, ChevronDown, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, ChevronUp, HistoryIcon } from 'lucide-react';
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { PAGE_SIZE } from '@/config/general';
import { type TranslationFunction } from '@/hooks/useTranslations';
import { cn } from '@/lib/utils';
import { Tabs, TabsList, TabsTrigger } from './ui/tabs';
type Column<T> = {
    header: string;
    accessorKey?: string;
    cell?: (row: T) => React.ReactNode;
    headerClassName?: string;
    cellClassName?: string;
    sortable?: boolean;
};
type SortDirection = 'asc' | 'desc';
type SortConfig = {
    field: string;
    direction: SortDirection;
};
type TabItem = {
    value: string;
    label: string;
    count?: number;
};
type DataTableProps<T> = {
    title?: React.ReactNode;
    loading?: boolean;
    data?: T[];
    columns: Column<T>[];
    currentPage?: number;
    totalPages?: number;
    pageSize?: number;
    totalItems?: number;
    sortConfig?: SortConfig;
    onPageChange?: (page: number) => void;
    onRowClick?: (row: T) => void;
    onSort?: (field: string) => void;
    t?: TranslationFunction;
    /** Dynamic Tabs */
    tabs?: TabItem[];
    activeTab?: string;
    onTabChange?: (tab: string) => void;
    /** Generic expandable rows — when `renderExpandedRow` is set, each row
     *  gets a leading chevron toggle and an extra spanning row below it for
     *  the expanded content. */
    expandedRowIds?: Set<string>;
    renderExpandedRow?: (row: T) => React.ReactNode;
    onToggleExpand?: (row: T) => void;
    /** Stable key accessor — defaults to `_id` / `id`. Used to key expand state. */
    rowKey?: (row: T) => string;
    /** When `true`, pins the first column (`columns[0]`) to the left edge of
     *  the scroll viewport so users on narrow phones keep the row identifier
     *  visible while swiping right to reach the actions column. The Table
     *  primitive already supports horizontal scroll; this flag adds `sticky
     *  left-0 bg-card` to the first `<th>` / `<td>` cells with a soft right
     *  shadow so the sticky boundary reads as "scroll under me". Default
     *  `false` for backward compatibility — opt in per-list. */
    stickyFirstColumn?: boolean;
};
export default function DataTable<T>({ title, loading, data = [], columns, currentPage = 1, totalPages = 1, pageSize = PAGE_SIZE, totalItems = 0, sortConfig, onPageChange = () => { }, onRowClick, onSort, t, tabs = [], activeTab, onTabChange, expandedRowIds, renderExpandedRow, onToggleExpand, rowKey, stickyFirstColumn = false }: DataTableProps<T>) {
    throw new Error("public-skeleton: not implemented");
}
export type { Column as DataTableColumn, TabItem };

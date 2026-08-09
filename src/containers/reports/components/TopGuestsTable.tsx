'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { RevenueCell } from './RevenueCell';
import type { CurrencyAmount } from '@/api/dashboard/types';
interface TopGuestsTableProps {
    guests: Array<{
        guestName: string;
        guestEmail: string;
        bookings: number;
        totalSpend: CurrencyAmount[];
        firstStay: number;
        lastStay: number;
    }> | null;
    currencyDisplay: string;
    locale: string;
    isPending: boolean;
}
function formatDate(epochMs: number, locale: string): string {
    throw new Error("public-skeleton: not implemented");
}
export function TopGuestsTable({ guests, currencyDisplay, locale, isPending }: TopGuestsTableProps) {
    throw new Error("public-skeleton: not implemented");
}

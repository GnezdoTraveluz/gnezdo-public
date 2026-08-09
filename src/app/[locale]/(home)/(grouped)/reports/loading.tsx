import { Card } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
/**
 * App-Router loading boundary for /reports.
 *
 * Mirrors ReportsContainer's first paint: page header + period switcher + export
 * button, a full-width tab bar, then a KPI row (2x2 lg:4-col grid), a full-width
 * chart, a 2-col chart row, and another full-width chart — all skeleton shapes
 * so the transition to real charts is CLS-free.
 */
export default function ReportsLoading() {
    throw new Error("public-skeleton: not implemented");
}

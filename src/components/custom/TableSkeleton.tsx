/**
 * Shared table skeleton — importing routes: policies, taxes, users, groups, invitations, channex.
 * Per container-vs-global promotion rule: lives here once 2+ containers import it.
 */
import { Skeleton } from '@/components/ui/skeleton';
interface TableSkeletonProps {
    columns?: number;
    rows?: number;
    className?: string;
}
export function TableSkeleton({ columns = 5, rows = 10, className = '' }: TableSkeletonProps) {
    throw new Error("public-skeleton: not implemented");
}

// ARCHIVE REFERENCE: _archive/components/channex/TaskIdToast.tsx
import { AlertTriangle, Copy, XCircle } from 'lucide-react';
import { useChannexTranslations } from '@/hooks/useTranslations';
export interface TaskIdToastBodyProps {
    /** Task IDs returned by the enqueue / full-sync endpoint. */
    taskIds: string[];
    /**
     * Optional per-index labels (e.g. ["Доступность", "Тарифы"] for full sync).
     * When omitted, IDs are listed plainly.
     */
    labels?: string[];
    /** Secondary line shown below the IDs (e.g. enqueued row count). */
    secondary?: string;
    /** Failed entries from a flush — shown when taskIds is empty. */
    failedEntries?: Array<{
        reason: string;
        error?: string;
    }>;
    /** Batches accepted by Channex but without a Task ID (no connected channel). */
    sentNoTaskId?: number;
    /** Callback invoked on copy. Defaults to navigator.clipboard.writeText. */
    onCopy?: (id: string) => void;
}
/**
 * Presentational body for a Sonner toast that shows Task IDs after a flush or
 * full-sync operation. The caller is responsible for rendering the toast
 * (e.g. `toast.success(<TaskIdToastBody taskIds={...} />)`).
 */
export function TaskIdToastBody({ taskIds, labels, secondary, failedEntries, sentNoTaskId = 0, onCopy }: TaskIdToastBodyProps) {
    throw new Error("public-skeleton: not implemented");
}

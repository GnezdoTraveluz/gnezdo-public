'use client';
import { Archive, Loader2 } from 'lucide-react';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import type { DialogTarget } from '../types';
interface ArchiveDialogLabels {
    title: string;
    description: string;
    confirm: string;
    cancel: string;
}
interface ArchiveDialogProps {
    target: DialogTarget;
    pending: boolean;
    labels: ArchiveDialogLabels;
    onClose: () => void;
    onConfirm: () => void;
}
/**
 * Stateless — confirms soft-archive of a property.
 *
 * RBAC: per `subjects.ts:14` and Fix 2, only managers can archive; superadmin
 * is read-only on properties. The card gate at `PropertyCard.showArchive`
 * (driven by `useCan('delete','properties')`) decides whether to render the
 * trigger button. The dialog itself is dumb — it only shows when invoked.
 *
 * Replaces the old `DeleteDialog`; the underlying action is now
 * `archiveProperty()` (status → 'archived' + best-effort channex removal)
 * rather than hard `properties.remove()`.
 */
export function ArchiveDialog({ target, pending, labels, onClose, onConfirm }: ArchiveDialogProps) {
    throw new Error("public-skeleton: not implemented");
}

'use client';
import { Loader2, Trash2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
interface DeleteGroupDialogProps {
    target: {
        id: string;
        name: string;
    } | null;
    pending: boolean;
    onClose: () => void;
    onConfirm: () => void;
}
/**
 * Confirm-deletion dialog for a user group. Stateless — the parent owns the
 * target id and the pending spinner state.
 */
export function DeleteGroupDialog({ target, pending, onClose, onConfirm }: DeleteGroupDialogProps) {
    throw new Error("public-skeleton: not implemented");
}

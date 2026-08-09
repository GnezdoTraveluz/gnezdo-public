'use client';
import { Loader2, Trash2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
interface RevokeInvitationDialogProps {
    target: {
        id: string;
        email: string;
    } | null;
    pending: boolean;
    onClose: () => void;
    onConfirm: () => void;
}
/**
 * Confirmation dialog for revoking a pending invitation. Stateless.
 */
export function RevokeInvitationDialog({ target, pending, onClose, onConfirm }: RevokeInvitationDialogProps) {
    throw new Error("public-skeleton: not implemented");
}

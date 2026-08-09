'use client';
import { Loader2, PowerOff } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import type { DialogTarget } from '../types';
interface DeactivateDialogLabels {
    title: string;
    description: string;
    confirm: string;
    cancel: string;
}
interface DeactivateDialogProps {
    target: DialogTarget;
    pending: boolean;
    labels: DeactivateDialogLabels;
    onClose: () => void;
    onConfirm: () => void;
}
/**
 * Stateless — confirms moving a property to `inactive` status.
 * Shows a Channex-link disclaimer when the target property is currently linked.
 *
 * RBAC: per `subjects.ts:14` and Fix 2, only managers can deactivate; superadmin
 * is read-only on properties. The card gate at `PropertyCard.canActivateDeactivate`
 * (driven by `useCan('write','properties')`) decides whether to render the
 * trigger button.
 */
export function DeactivateDialog({ target, pending, labels, onClose, onConfirm }: DeactivateDialogProps) {
    throw new Error("public-skeleton: not implemented");
}

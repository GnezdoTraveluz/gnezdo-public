'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import { Copy, Loader2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { createInvitation } from '@/api/invitations/createInvitation';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { inviteFormSchema, type InviteFormValues } from '../schemas/inviteFormSchema';
import { buildInviteUrl } from '../utils/config';
import type { Role, UserGroup } from '../types';
import type { Invitation } from '@/api/invitations/types';
interface InviteDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    /**
     * Roles the current inviter is allowed to grant. Tightened server-side by
     * `invitations` `before.create` and locally by `inviteFormSchema(allowedRoles)`,
     * so the dialog never offers a role the caller cannot create.
     * - empty: dialog renders no role field; caller's responsibility to gate the
     *   trigger
     * - length 1: role is pre-selected, hidden in the UI
     * - length > 1: role select with only the allowed options
     */
    allowedRoles: readonly Role[];
    groups: UserGroup[];
    /** Existing invitations — used to surface a "already invited" warning
     *  and disable submit when an unconsumed, unexpired invite already
     *  exists for the typed email. */
    invitations?: Invitation[];
}
const formatRoleLabel = (role: Role, t: ReturnType<typeof useTranslations<'users'>>) => {
    throw new Error("public-skeleton: not implemented");
};
/**
 * Stateless invite dialog. Submits via the `createInvitation` server action
 * and surfaces the returned `inviteUrl` so the inviter can copy it.
 */
export function InviteDialog({ open, onOpenChange, allowedRoles, groups, invitations = [] }: InviteDialogProps) {
    throw new Error("public-skeleton: not implemented");
}

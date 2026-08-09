'use client';
import { Check, Loader2, Pencil, Power, PowerOff, RotateCw, Trash2, UserPlus, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { ROLE_BADGE_VARIANTS, type Role, type UserWithGroupName } from '../types';
import type { Invitation } from '@/api/invitations/types';
import type { UserGroup } from '@/api/userGroups/types';
import type { DataTableColumn } from '@/components/data-table';
import type { useTranslations as NextIntlUseTranslations } from 'next-intl';
/** Translator returned by `useTranslations('users')` — supports `key` + interpolation values. */
type UsersTranslator = ReturnType<typeof NextIntlUseTranslations<'users'>>;
interface GetUserColumnsParams {
    /** Translator bound to the `users` namespace — passed in by the caller
     *  because `useTranslations` is a hook and can't be called here. */
    t: UsersTranslator;
    currentUserRole: Role | null;
    /** Current user's `_id` — disables the Switch on the operator's own row
     *  so a manager can't accidentally lock themselves out. */
    currentUserId?: string;
    groups: UserGroup[];
    onAssignGroup: (user: UserWithGroupName) => void;
    /** Fire-and-forget toggle. Receives the row and the requested
     *  next-checked state; the parent calls `patchStatus` directly with
     *  the flipped value (no confirmation dialog). */
    onToggleStatus: (user: UserWithGroupName, nextChecked: boolean) => void;
    pendingStatusId: string | null;
}
interface GetInvitationColumnsParams {
    t: UsersTranslator;
    currentUserRole: Role | null;
    groups: UserGroup[];
    onRevokeRequest: (invitation: Invitation) => void;
    onResend: (invitation: Invitation) => Promise<void>;
    resendingId: string | null;
}
/**
 * Inline role pill. Mirrors `StatusBadge`/`ApprovalBadge` in
 * `containers/exampleContainer/utils/config.tsx` — column helpers stay
 * co-located with the column factory, not exported.
 */
const RoleBadge = ({ role }: {
    role: Role | string;
}) => {
    throw new Error("public-skeleton: not implemented");
};
/**
 * Column factory for the users table. Extracted from `UsersTable.tsx` so the
 * definitions live next to the other column helpers (`utils/config.tsx`) and
 * follow the `exampleContainer/components/VehiclesTable.tsx` +
 * `utils/config.tsx` pattern.
 */
export const getUserColumns = ({ t, currentUserRole, currentUserId, groups, onAssignGroup, onToggleStatus, pendingStatusId }: GetUserColumnsParams): DataTableColumn<UserWithGroupName>[] => {
    throw new Error("public-skeleton: not implemented");
};
/** Local date formatter shared by the invitations table. */
export const formatInvitationDate = (value: number): string => {
    throw new Error("public-skeleton: not implemented");
};
/**
 * Build the client-side invitation link from the stored token. D18 — resend
 * never round-trips to the backend, so the link must be reconstructible.
 */
export const buildInviteUrl = (invitation: Invitation): string => {
    throw new Error("public-skeleton: not implemented");
};
/**
 * Column factory for the invitations table. Extracted from `InvitationsSection`
 * to keep column definitions reusable / testable, mirroring the users factory
 * above and the `exampleContainer` pattern.
 */
export const getInvitationColumns = ({ t, currentUserRole, groups, onRevokeRequest, onResend, resendingId }: GetInvitationColumnsParams): DataTableColumn<Invitation>[] => {
    throw new Error("public-skeleton: not implemented");
};
interface GetUserGroupColumnsParams {
    t: UsersTranslator;
    currentUserRole: Role | null;
    /** Number of users currently assigned to a group, keyed by group id. */
    memberCountByGroup: Record<string, number>;
    editingId: string | null;
    draftName: string;
    onDraftNameChange: (value: string) => void;
    savingId: string | null;
    onStartRename: (group: UserGroup) => void;
    onCommitRename: (group: UserGroup) => void;
    onCancelRename: () => void;
    onDeleteRequest: (group: UserGroup) => void;
}
const formatUpdatedAt = (value: number | undefined): string => {
    throw new Error("public-skeleton: not implemented");
};
/**
 * Column factory for the user-groups table. Mirrors `getUserColumns` /
 * `getInvitationColumns` above: column definitions live next to the other
 * helpers in `utils/config.tsx` per the exampleContainer pattern. Inline
 * rename state lives at the table level — the factory only renders.
 */
export const getUserGroupColumns = ({ t, currentUserRole, memberCountByGroup, editingId, draftName, onDraftNameChange, savingId, onStartRename, onCommitRename, onCancelRename, onDeleteRequest }: GetUserGroupColumnsParams): DataTableColumn<UserGroup>[] => {
    throw new Error("public-skeleton: not implemented");
};

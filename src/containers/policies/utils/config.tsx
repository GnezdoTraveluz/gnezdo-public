'use client';
import { Edit, Eye, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { type Role } from '@/lib/rbac/roles';
import type { Policy } from '@/api/policies/types';
import type { DataTableColumn } from '@/components/data-table';
import type { useTranslations as NextIntlUseTranslations } from 'next-intl';
/** Translator bound to the `policies` namespace. */
type PoliciesTranslator = ReturnType<typeof NextIntlUseTranslations<'policies'>>;
interface GetPolicyColumnsParams {
    t: PoliciesTranslator;
    onEdit: (policy: Policy) => void;
    onDelete: (policy: Policy) => void;
    /**
     * View-mode callback — opens the read-only drawer. Always wired up
     * (visible to all roles including super_admin) so the column header
     * stays aligned with every data column even when edit/delete are
     * hidden.
     */
    onView: (policy: Policy) => void;
    /**
     * Coarse RBAC gate for edit/delete row actions. Mirrors `can('write',
     * 'policies')` — `false` only for super_admin (who is read-only on
     * the policies surface). The finer system-row gate runs in the
     * `role` ternary below.
     */
    canWrite?: boolean;
    /**
     * Caller's role — used to surface the edit/delete pair on system rows
     * for the manager role, who is allowed to curate the seeded defaults
     * (per `services/policies/policies.ts#enforceMutateRBAC`). For
     * super_admin (`canWrite=false`) and for the client role (BE blocks
     * any patch on a system row regardless of ownership), the system-row
     * action pair stays hidden.
     */
    role?: Role | null;
}
const formatUpdated = (value: number | undefined): string => {
    throw new Error("public-skeleton: not implemented");
};
/**
 * F-1 RBAC for the actions column:
 *   - super_admin: read-only → View only.
 *   - client      : full CRUD on own rows; system rows are not theirs so
 *                   the buttons stay hidden. BE rejects any cross-attempt
 *                   via `enforceMutateRBAC`.
 *   - manager     : full CRUD on every row including system defaults.
 *
 * Default-true guards on both `canWrite` and `role` mirror how the rest
 * of the FE handles un-hydrated role state — `useCan`/`useMe` return
 * a transient `false` / `null` for the first paint before the cookie
 * resolves, and the column still has to render meaningfully.
 */
export const getPolicyColumns = ({ t, onEdit, onDelete, onView, canWrite = true, role = null }: GetPolicyColumnsParams): DataTableColumn<Policy>[] => [
    {
        header: t('policies_col_title'),
        // Sticky-first-column constraint — cap width so the title doesn't
        // swallow half the viewport on phone. Cell content truncates; the
        // full title stays available via the row's "View" drawer.
        cellClassName: 'max-w-[180px]',
        cell: (row) => (<div className="flex min-w-0 items-center gap-2">
                <span className="truncate font-medium">{row.generalPolicy?.title ?? '—'}</span>
                {/* F1 — surface system-default attribution so the table
                mirrors the property-form badge. */}
                {row.isSystem ? (<span className="bg-muted text-muted-foreground inline-flex shrink-0 items-center rounded px-1.5 py-0.5 text-xs font-medium">
                        {t('policies_col_system_default')}
                    </span>) : null}
            </div>)
    },
    {
        header: t('policies_col_currency'),
        cell: (row) => <span>{row.generalPolicy?.currency ?? '—'}</span>
    },
    {
        header: t('policies_col_updated'),
        cell: (row) => <span className="text-muted-foreground text-sm">{formatUpdated(row.updatedAt)}</span>
    },
    {
        header: t('policies_col_actions'),
        headerClassName: 'w-40 text-right',
        cellClassName: 'text-right',
        cell: (row) => (<div className="flex items-center justify-end gap-1">
                <Button type="button" variant="ghost" size="icon" onClick={() => onView(row)} aria-label={t('policies_action_view')} className="min-h-11 min-w-11 sm:h-9 sm:w-9">
                    <Eye className="h-4 w-4"/>
                </Button>
                {/* Edit + Delete render for every row the caller can
                mutate. For the manager role this includes system
                rows; for the client role only their own rows
                (every visible system row is theirs=false so the
                branch is false); for super_admin `canWrite=false`
                hides every mutation button. */}
                {canWrite && (!row.isSystem || role === 'manager') ? (<>
                        <Button type="button" variant="ghost" size="icon" onClick={() => onEdit(row)} aria-label={t('policies_action_edit')} className="min-h-11 min-w-11 sm:h-9 sm:w-9">
                            <Edit className="h-4 w-4"/>
                        </Button>
                        <Button type="button" variant="ghost" size="icon" onClick={() => onDelete(row)} aria-label={t('policies_action_delete')} className="text-muted-foreground hover:text-destructive min-h-11 min-w-11 sm:h-9 sm:w-9">
                            <Trash2 className="h-4 w-4"/>
                        </Button>
                    </>) : null}
            </div>)
    }
];

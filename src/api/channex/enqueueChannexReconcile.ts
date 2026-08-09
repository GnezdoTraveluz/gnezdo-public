'use server';
/**
 * Enqueue a non-destructive full reconcile — server-side wrapper around the
 * `ChannexService.ariReconcile` custom method (see `channex.class.ts`).
 *
 * Diff-based reconcile over the next 500 days: fetches Channex's current ARI
 * (rate + availability + restrictions), computes the desired PMS state per
 * day, and pushes only the days where PMS and Channex disagree. Days where
 * either side has been edited more recently are left untouched. This is the
 * real "sync" path; `enqueueChannexAri` is for manual per-row pushes and
 * `ariFullSync` is the cert-test one-shot (overwrites with synthetic data).
 *
 * Routes through the Feathers REST client: `POST /channex/ari` with
 * `X-Service-Method: ariReconcile` header. The upstream method takes
 * `{ channexPropertyId }` and returns `{ streamUrl: string }` — an opaque
 * GET URL the FE opens with `EventSource` to receive per-day progress
 * events. The transport details (token, polling, etc.) are owned by the BE.
 *
 * **Role gate**: this verb is `manager`-only on the BE side (the
 * `managerOnlyGate` on the reconcile SSE mount + the verb-level
 * `verbRoles: ['manager']` on `CHANNEX_SUBPATHS.ari-reconcile` reject
 * `super_admin` and `client`). The FE wrapper does not re-check — the
 * `FullSyncTab` gates the button with `<Can action="manage"
 * subject="channex-reconcile">` and the per-property detail page
 * `requireRole(['manager', 'super_admin'])` lets `super_admin` reach the
 * page (read-only access to the other tabs), but the reconcile tab itself
 * is hidden for non-managers.
 *
 * Called from the channex UI `FullSyncTab` (client component). Returned raw
 * — the upstream method's response shape is echoed unchanged.
 */
import { createFeathersServerClient } from '@/services/feathersServer';
export interface ChannexReconcileRequest {
    channexPropertyId: string;
}
/** Response shape the BE returns from `ariReconcile`. Cast to `unknown`
 *  at the boundary because Feathers' service type is loose; the FE only
 *  cares about `streamUrl`. */
export interface ChannexReconcileResponse {
    streamUrl: string;
}
export const enqueueChannexReconcile = async (body: ChannexReconcileRequest): Promise<unknown> => {
    throw new Error("public-skeleton: not implemented");
};

/**
 * Sonner is the toast system for this app (see `@/components/ui/sonner.tsx`,
 * wired up as <Toaster /> in the root layout). This file is a thin
 * compatibility shim so legacy call sites shaped like:
 *
 *   const { toast } = useToast();
 *   toast({ title: 'Saved', description: '...' });
 *
 * can be ported over with minimal churn. Prefer importing `toast` from
 * 'sonner' directly in new code — this hook exists only to ease migration.
 */
import { toast } from 'sonner';
export function useToast() {
    throw new Error("public-skeleton: not implemented");
}
export { toast };

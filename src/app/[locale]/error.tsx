'use client';
import { ErrorPage } from '@/components/custom/ErrorPage';
import { BrickStackAtom } from '@/components/custom/ErrorPageAtoms';
/**
 * Locale-scoped error boundary. Catches errors thrown inside the locale
 * layout or its children. Forwards Next.js `reset` to the shared
 * ErrorPage shell so the new attempt-counting + copy-for-support
 * behaviour applies. The `error` parameter is captured by the boundary
 * but we deliberately do NOT surface the digest in the UI to avoid
 * leaking sensitive path / hook names — it's available to the operator
 * via the "Copy error details" button (the Session row carries the
 * build hash which is sufficient for support correlation).
 */
export default function LocaleError({ error: _error, reset }: {
    error: Error & {
        digest?: string;
    };
    reset: () => void;
}) {
    throw new Error("public-skeleton: not implemented");
}

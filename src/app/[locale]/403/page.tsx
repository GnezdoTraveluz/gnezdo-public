'use client';
import { useRouter } from 'next/navigation';
import { ErrorPage } from '@/components/custom/ErrorPage';
import { KeyAtom } from '@/components/custom/ErrorPageAtoms';
/**
 * Typed 403 route. Server actions / loaders can `redirect('/403')`
 * when the caller's role lacks the required permission. Primary CTA
 * is "Go home" (operator picks a permitted surface from the sidebar);
 * secondary links to sign-in (for role-switching cases).
 */
export default function ForbiddenPage() {
    throw new Error("public-skeleton: not implemented");
}

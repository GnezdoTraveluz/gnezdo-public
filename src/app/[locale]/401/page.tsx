'use client';
import { useRouter } from 'next/navigation';
import { ErrorPage } from '@/components/custom/ErrorPage';
import { LockAtom } from '@/components/custom/ErrorPageAtoms';
/**
 * Typed 401 route. Server actions / loaders can `redirect('/401')`
 * or `notFound()`-equivalent; operators land here when their session
 * has expired or they hit a protected surface unauthenticated.
 * The "Sign in" CTA points to `/auth/login`; secondary lands on home.
 */
export default function UnauthorizedPage() {
    throw new Error("public-skeleton: not implemented");
}

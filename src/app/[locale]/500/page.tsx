'use client';
import { useRouter } from 'next/navigation';
import { ErrorPage } from '@/components/custom/ErrorPage';
import { BrickStackAtom } from '@/components/custom/ErrorPageAtoms';
/**
 * Typed 500 route. Server actions / loaders can throw a 500-shaped
 * error and Next.js will render this surface. Uses the shared
 * ErrorPage shell with the 500 brick-stack atom. The primary "Retry"
 * CTA calls router.refresh(); the secondary "Reload page" CTA
 * triggers a full reload (last resort when the boundary won't
 * unstick itself).
 */
export default function ServerErrorPage() {
    throw new Error("public-skeleton: not implemented");
}

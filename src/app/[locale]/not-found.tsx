'use client';
import { useRouter } from 'next/navigation';
import { ErrorPage } from '@/components/custom/ErrorPage';
import { CompassAtom } from '@/components/custom/ErrorPageAtoms';
import type { Metadata } from 'next';
export const metadata: Metadata = {
    title: 'Page not found',
    robots: { index: false, follow: false }
};
/**
 * Next.js catch-all 404. Mounts the shared ErrorPage shell with the
 * 404 compass atom + the existing "Take me back / Go home" CTAs.
 *
 * Implicitly a client component (useRouter triggers the boundary).
 */
export default function NotFound() {
    throw new Error("public-skeleton: not implemented");
}

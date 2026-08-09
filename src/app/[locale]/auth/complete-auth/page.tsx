import { Suspense } from 'react';
import CompleteAuthContainer from '@/containers/auth/CompleteAuthContainer';
import type { Metadata } from 'next';
export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
    title: 'Completing sign-in',
    description: 'Finishing your secure sign-in to Gnezdo.',
    robots: { index: false, follow: false }
};
export default async function CompleteAuthPage() {
    throw new Error("public-skeleton: not implemented");
}

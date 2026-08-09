import { Suspense } from 'react';
import SignUpContainer from '@/containers/auth/SignUpContainer';
import type { Metadata } from 'next';
export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
    title: 'Create account',
    description: 'Create your Gnezdo account and start managing your short-stay properties in minutes.',
    robots: { index: false, follow: false }
};
export default async function SignUpPage() {
    throw new Error("public-skeleton: not implemented");
}

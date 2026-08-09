import { Suspense } from 'react';
import SignInContainer from '@/containers/auth/SignInContainer';
import type { Metadata } from 'next';
export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
    title: 'Sign in',
    description: 'Sign in to your Gnezdo workspace to manage your short-stay properties, bookings, and channels.',
    robots: { index: false, follow: false }
};
export default async function SignInPage() {
    throw new Error("public-skeleton: not implemented");
}

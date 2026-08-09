import { Suspense } from 'react';
import ForgotPasswordContainer from '@/containers/auth/ForgotPasswordContainer';
import type { Metadata } from 'next';
export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
    title: 'Reset your password',
    description: "Reset your Gnezdo password — we'll send a secure link to your inbox.",
    robots: { index: false, follow: false }
};
export default async function ForgotPasswordPage() {
    throw new Error("public-skeleton: not implemented");
}

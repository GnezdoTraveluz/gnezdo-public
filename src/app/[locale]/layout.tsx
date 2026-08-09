import { AntdRegistry } from '@ant-design/nextjs-registry';
import '@ant-design/v5-patch-for-react-19';
import { SerwistProvider } from '@serwist/turbopack/react';
import { ConfigProvider } from 'antd';
import { Geist_Mono, Onest } from 'next/font/google';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { PublicEnvScript } from 'next-runtime-env';
import React from 'react';
import { Toaster } from 'sonner';
import { MiniAppRootProvider } from '../../components/MiniAppRoot/MiniAppRootProvider';
import { locales, type Locale } from '../../i18n/config';
import NotFound from './not-found';
import type { Metadata } from 'next';
const onest = Onest({
    variable: '--font-onest',
    subsets: ['latin', 'cyrillic']
});
const geistMono = Geist_Mono({
    variable: '--font-geist-mono',
    subsets: ['latin']
});
const APP_URL = process.env.NEXT_PUBLIC_SOCKET_URL || 'https://app.example.com';
interface LocaleLayoutProps {
    children: React.ReactNode;
    params: Promise<{
        locale: string;
    }>;
}
/**
 * Per-locale metadata: keep the parent's title template (%s · Gnezdo) by
 * only declaring the bare `title` here (no `default`), then layer in the
 * correct og:locale and a canonical URL pointing at the current locale.
 */
export async function generateMetadata({ params }: LocaleLayoutProps): Promise<Metadata> {
    throw new Error("public-skeleton: not implemented");
}
export function generateStaticParams() {
    throw new Error("public-skeleton: not implemented");
}
export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
    throw new Error("public-skeleton: not implemented");
}

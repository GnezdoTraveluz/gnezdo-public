import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, type RenderOptions } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import ruMessages from '@/i18n/locales/ru.json';
import type { ReactElement, ReactNode } from 'react';
/**
 * Render a tree wrapped in the providers the app actually uses:
 *   - next-intl NextIntlClientProvider (Russian locale — the auth
 *     SignIn/SignUp tests assert against Russian strings)
 *   - TanStack Query QueryClientProvider with a fresh, isolated
 *     QueryClient per render (so tests never see stale cache state
 *     from a previous run).
 *
 * Tests should still mock the hooks that hit the network
 * (`useRouter`, `useMe`, `useQueryClient`) — this util just provides
 * the framework-level wrappers.
 */
export function renderWithProviders(ui: ReactElement, options: Omit<RenderOptions, 'wrapper'> = {}) {
    throw new Error("public-skeleton: not implemented");
}

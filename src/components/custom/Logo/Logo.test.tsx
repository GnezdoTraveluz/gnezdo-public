import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
// `next-intl/navigation` (transitively imported by `@/i18n/navigation`,
// which the Logo component uses for its `Link` wrapper) has an unresolved
// `next/navigation` import in the vitest+jsdom ESM environment. Mock it
// out for tests — production code is unaffected.
vi.mock('@/i18n/navigation', () => ({
    Link: ({ children, href, className }: {
        children: React.ReactNode;
        href: string;
        className?: string;
    }) => (<a href={href} className={className}>
            {children}
        </a>)
}));
import { Logo } from './Logo';
describe('Logo', () => {
    throw new Error("public-skeleton: not implemented");
});

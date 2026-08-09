import { render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { BottomNav } from './BottomNav';
// Pure resolver tests live next to the component because the resolver is
// exported from the sibling `constants.ts`. Importing via the module under
// test keeps a single source of truth.
import { resolveBottomNavItems } from '../constants';
// ─── Module mocks ────────────────────────────────────────────────────────────
// `next-intl`'s hooks live behind `@/hooks/useLocale` and
// `@/hooks/useTranslations`; both forward to the next-intl package, so
// mocking next-intl covers every consumer in this file.
let mockPathname = '/en/dashboard';
let mockLocale = 'en';
vi.mock('next-intl', () => ({
    useLocale: () => mockLocale,
    useTranslations: () => (key: string) => key
}));
// `Link` and `usePathname` come from `@/lib/navigation` (next-intl wrapper).
// Stub `Link` to a plain `<a>` so jsdom can assert href + aria-current,
// and expose a mutable `mockPathname` for each test.
vi.mock('@/lib/navigation', () => ({
    Link: ({ children, href, ...rest }: {
        children: React.ReactNode;
        href: string;
    } & React.AnchorHTMLAttributes<HTMLAnchorElement>) => (<a href={href} {...rest}>
            {children}
        </a>),
    usePathname: () => mockPathname
}));
// next/link isn't used at runtime here (the component pulls `Link` from
// `@/lib/navigation`), but the component also re-exports `next/link` for
// test-mock symmetry. Provide a no-op so the module side-effect doesn't
// pull in the real router.
vi.mock('next/link', () => ({
    default: ({ children, href }: {
        children: React.ReactNode;
        href: string;
    }) => <a href={href}>{children}</a>
}));
// ─── Test fixture ────────────────────────────────────────────────────────────
// Reuse the same role-aware builders the production component uses so the
// resolver contract is exercised against the real shape (catches icon- and
// order-related drift in `constants.ts`).
import { clientMenuItems, managerMenuItems } from '../constants';
const translate = (key: string) => key;
const managerItems = managerMenuItems({ t: translate }).menuItems;
const clientItems = clientMenuItems({ t: translate }).menuItems;
// ─── Pure resolver ───────────────────────────────────────────────────────────
describe('resolveBottomNavItems', () => {
    throw new Error("public-skeleton: not implemented");
});
// ─── Component contract ──────────────────────────────────────────────────────
describe('<BottomNav />', () => {
    throw new Error("public-skeleton: not implemented");
});

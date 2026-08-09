import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { QuickActionsPopover } from './QuickActionsPopover';
vi.mock('next-intl', () => ({
    useTranslations: () => (key: string) => key
}));
vi.mock('@/lib/navigation', () => ({
    useRouter: () => ({ push: vi.fn() })
}));
describe('QuickActionsPopover', () => {
    throw new Error("public-skeleton: not implemented");
});

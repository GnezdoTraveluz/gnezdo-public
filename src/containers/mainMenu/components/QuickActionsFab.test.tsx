import { act, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { QuickActionsFab } from './QuickActionsFab';
let mockPush = vi.fn();
let mockHasOpenSubItems = false;
vi.mock('next-intl', () => ({
    useTranslations: () => (key: string) => key
}));
vi.mock('@/lib/navigation', () => ({
    useRouter: () => ({ push: mockPush })
}));
vi.mock('../hooks/useBottomNavChrome', () => ({
    useBottomNavChrome: () => ({
        hasOpenSubItems: mockHasOpenSubItems,
        setHasOpenSubItems: vi.fn()
    })
}));
describe('<QuickActionsFab />', () => {
    throw new Error("public-skeleton: not implemented");
});

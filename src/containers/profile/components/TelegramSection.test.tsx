import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { TelegramSection } from './TelegramSection';
vi.mock('next-intl', () => ({
    useTranslations: () => (key: string) => key
}));
vi.mock('next/navigation', () => ({
    useRouter: () => ({ refresh: vi.fn() })
}));
vi.mock('@/containers/profile/services/telegramLink', () => ({
    telegramLink: vi.fn().mockResolvedValue({ url: 'https://t.me/gnezdo_bot?start=token123', token: 'token123', expiresAt: '2025-01-01' })
}));
describe('TelegramSection', () => {
    throw new Error("public-skeleton: not implemented");
});

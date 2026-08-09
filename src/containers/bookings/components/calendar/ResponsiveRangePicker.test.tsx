import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ResponsiveRangePicker } from './ResponsiveRangePicker';
vi.mock('@/containers/bookings/hooks/useBookingsViewport', () => ({
    useBookingsViewport: () => 'mobile'
}));
vi.mock('next-intl', () => ({
    useTranslations: () => (key: string) => key
}));
vi.mock('@/components/ui/calendar', () => ({
    Calendar: ({ onSelect }: {
        onSelect?: (range: {
            from: Date;
            to: Date;
        }) => void;
    }) => (<button type="button" onClick={() => onSelect?.({ from: new Date(2026, 6, 10), to: new Date(2026, 6, 12) })}>
            pick-range
        </button>)
}));
describe('ResponsiveRangePicker', () => {
    throw new Error("public-skeleton: not implemented");
});

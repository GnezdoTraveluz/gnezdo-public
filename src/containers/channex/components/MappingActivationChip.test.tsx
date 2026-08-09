import { render, screen } from '@testing-library/react';
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { describe, expect, it, vi } from 'vitest';
import { MappingActivationChip } from './MappingActivationChip';
vi.mock('next-intl', () => ({
    useTranslations: () => (key: string) => key
}));
describe('<MappingActivationChip />', () => {
    throw new Error("public-skeleton: not implemented");
});

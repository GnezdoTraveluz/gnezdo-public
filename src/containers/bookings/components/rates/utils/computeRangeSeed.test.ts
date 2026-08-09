import { describe, expect, it } from 'vitest';
import type { ChannexAriCurrent } from '@/api/channex/types';
import { computeRangeSeed } from './computeRangeSeed';
const day = (yyyy: number, mm: number, dd: number): number => new Date(yyyy, mm - 1, dd, 12).getTime();
const buildRows = (entries: Array<[
    string,
    Partial<ChannexAriCurrent['rows'][number]>
]>) => {
    throw new Error("public-skeleton: not implemented");
};
describe('computeRangeSeed', () => {
    throw new Error("public-skeleton: not implemented");
});

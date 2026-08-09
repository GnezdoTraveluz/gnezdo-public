'use client';
import { useRole } from '@/hooks/useRole';
import { can } from './subjects';
import type { Action, Subject } from './subjects';
export function useCan(action: Action, subject: Subject): boolean {
    throw new Error("public-skeleton: not implemented");
}

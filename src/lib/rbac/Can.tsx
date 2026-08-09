'use client';
import { useCan } from './useCan';
import type { Action, Subject } from './subjects';
import type { ReactNode } from 'react';
interface CanProps {
    action: Action;
    subject: Subject;
    fallback?: ReactNode;
    children: ReactNode;
}
export function Can({ action, subject, fallback = null, children }: CanProps) {
    throw new Error("public-skeleton: not implemented");
}

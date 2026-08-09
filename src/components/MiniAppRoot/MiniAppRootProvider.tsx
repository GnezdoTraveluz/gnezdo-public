'use client';
import { usePathname } from 'next/navigation';
import { MiniAppRoot } from './MiniAppRoot';
import type { ReactNode } from 'react';
const MINI_SEGMENT = '/mini';
interface Props {
    children: ReactNode;
}
export function MiniAppRootProvider({ children }: Props): React.ReactElement {
    throw new Error("public-skeleton: not implemented");
}

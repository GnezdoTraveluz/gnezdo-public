'use client';
import { backButton, init, initData, miniApp, themeParams } from '@telegram-apps/sdk';
import { useLaunchParams, useSignal } from '@telegram-apps/sdk-react';
import { useEffect, type ReactNode } from 'react';
import { useDidMount } from '@/hooks/useDidMount';
import { Loading } from './Loading';
const MOBILE_PLATFORMS = new Set(['ios', 'android']);
interface Props {
    children: ReactNode;
}
export function MiniAppRootInner({ children }: Props): ReactNode {
    throw new Error("public-skeleton: not implemented");
}
function ThemeShell({ children }: {
    children: ReactNode;
}): ReactNode {
    throw new Error("public-skeleton: not implemented");
}

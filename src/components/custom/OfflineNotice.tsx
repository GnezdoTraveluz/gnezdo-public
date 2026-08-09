'use client';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
/**
 * Sticky banner shown at the top of the (home) layout when
 * `navigator.onLine` is false. Listens for `online` / `offline` window
 * events so a flap between wifi states surfaces immediately.
 *
 * Sits ABOVE the sidebar/topbar shell so the operator always sees the
 * offline state. No dismiss button — the banner clears itself the moment
 * the connection is restored.
 */
export function OfflineNotice() {
    throw new Error("public-skeleton: not implemented");
}

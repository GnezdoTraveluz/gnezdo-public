'use client';
import { useSerwist } from '@serwist/turbopack/react';
import { useTranslations } from 'next-intl';
import { useEffect, useRef } from 'react';
import { toast } from 'sonner';
/**
 * Listens for the Serwist `waiting` lifecycle event (a new SW is
 * installed and waiting to take over) and surfaces a sticky Sonner toast
 * offering a one-click reload. The Serwist SW is configured with
 * `skipWaiting: true` and `clientsClaim: true` in `src/app/sw.ts`, so
 * once the user accepts the toast and `messageSkipWaiting()` is called,
 * the new SW activates on the next microtask and a reload lands the
 * fresh app shell + i18n bundles.
 *
 * - `wasWaitingBeforeRegister` (set by `@serwist/window` on first emit
 *   when a new SW was already waiting by the time we mounted) is
 *   treated identically to a fresh `waiting` event — the toast still
 *   fires, the user gets the same offer to reload.
 *
 * - Listener is attached once and torn down on unmount via the named
 *   function ref pattern (no stale-closure trap if `serwist` instance
 *   reference changes between renders).
 *
 * - `useSerwist()` returns `null` until `<SerwistProvider>` has the
 *   live instance ready (SSR + first hydration). The effect bails
 *   when `serwist === null` and retries on the next render.
 *
 * Render path is empty — this component is logic-only.
 */
export function PWAUpdateToast() {
    throw new Error("public-skeleton: not implemented");
}

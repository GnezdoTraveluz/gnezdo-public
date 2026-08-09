'use client';
import { useLinkStatus } from 'next/link';
import { cn } from '@/lib/utils';
/**
 * Inline pending indicator for `<Link>` navigation. Renders a tiny
 * honey-gold pulsing dot next to the link's label while the destination
 * route is being resolved by the App Router. Sits at zero opacity the
 * rest of the time so the link looks unchanged.
 *
 * Uses Next 16's `useLinkStatus()` (built on React `useOptimistic`),
 * which is the official way to show "subtle, inline feedback" on a
 * `<Link>` between click and history commit — exactly the case for
 * force-dynamic routes without their own `loading.js` boundary.
 *
 * `aria-hidden` because the visual is decorative; screen readers
 * already announce the destination via the link's text.
 */
export function LinkHint() {
    throw new Error("public-skeleton: not implemented");
}

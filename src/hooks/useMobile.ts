'use client';
import * as React from 'react';
const MOBILE_BREAKPOINT = 768;
/**
 * Returns `true` on phones (viewport < 768px), `false` on desktop.
 *
 * Starts as `undefined` so the server render and the first client render
 * always agree (`!!undefined === false`). A `useEffect` then patches the
 * real viewport value after mount, which triggers the post-hydration
 * re-render that swaps the mobile `<Sheet>` in. The `Sidebar` component
 * (see `src/components/ui/sidebar.tsx`) renders BOTH branches and lets
 * CSS show one / hide the other, so this hook is only used to drive
 * the mobile Sheet's `open` toggle — never to pick which branch to
 * mount. That keeps SSR + first client output byte-identical, which
 * kills the hydration error the previous lazy-init introduced.
 */
export function useIsMobile() {
    throw new Error("public-skeleton: not implemented");
}

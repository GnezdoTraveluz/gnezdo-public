import { createNavigation } from 'next-intl/navigation';

import { routing } from './routing';

// Localized navigation helpers — `Link`, `useRouter`, `usePathname`,
// `redirect`, and `getPathname` are all locale-aware so callers don't
// have to thread the current locale through manually.
export const { Link, redirect, usePathname, useRouter, getPathname } = createNavigation(routing);

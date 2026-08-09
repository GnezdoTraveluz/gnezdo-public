'use client';
import Link from 'next/link';
import * as React from 'react';
import { useLocale } from '@/hooks/useLocale';
import { useMainMenuTranslations } from '@/hooks/useTranslations';
import { Link as LocaleLink, usePathname } from '@/lib/navigation';
import { toCanonicalRole } from '@/lib/rbac/roles';
import { cn } from '@/lib/utils';
import { type UserRole } from '../../auth/types';
import { clientMenuItems, managerMenuItems, resolveBottomNavItems } from '../constants';
import { useBottomNavChrome } from '../hooks/useBottomNavChrome';
interface BottomNavProps {
    role: UserRole;
    className?: string;
}
/** iOS 26 "Liquid Glass" floating bottom capsule for `< md` viewports.
 *
 *  This is the only mobile navigation surface — the topbar `SidebarTrigger`
 *  is hidden below `md` (see `(home)/layout.tsx`), so the mobile `Sheet`
 *  never opens. The capsule sits at `z-40`; the (still-mounted) Sheet
 *  would overlay it at `z-50` if it ever opened programmatically.
 *
 *  Items resolve from the same role-aware builders the desktop sidebar uses,
 *  so mobile and desktop never drift.
 *
 *  When the active item is a parent with sub-items (Bookings, Properties,
 *  Users) the capsule morphs: a segmented chip row slides up above the
 *  icons so every destination stays one thumb-tap away (iOS 26 Apple
 *  Music / App Store pattern). On inactive or leaf items the capsule
 *  shows only the icon row.
 */
export function BottomNav({ role, className }: BottomNavProps) {
    throw new Error("public-skeleton: not implemented");
}
export default BottomNav;
// Side-effect-free re-export of `next/link` for type-only symmetry in test
// mocks; not used at runtime.
export { Link };

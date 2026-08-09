import { BarChart3, Building2, CalendarDays, CalendarRange, ContactRound, 
// CreditCard,        // HIDDEN 2026-07-18 — billing entry commented out below
Home, LayoutDashboard, LineChart, List, Mail, 
// MessageSquare,     // HIDDEN 2026-07-18 — messages menu item commented out below
Network, Receipt, Shield, 
// Star,              // HIDDEN 2026-07-18 — reviews menu item commented out below
UserPen, Users2 } from 'lucide-react';
import { appRoutes } from '@/config/appRoutes';
import type { LucideIcon } from 'lucide-react';
interface RawSubMenuItem {
    title: string;
    icon: LucideIcon;
    url: string;
}
interface RawMenuItem {
    title: string;
    icon: LucideIcon;
    /** Top-level route for the entry. `withUrl()` writes this in the role
     *  builders; parents with sub-items (Bookings, Properties, Users) leave
     *  it unset and resolve via their first sub-item. */
    url?: string;
    /** Sub-items rendered under this parent when present. */
    subItems?: RawSubMenuItem[];
    /** When true, the menu item is rendered disabled (no navigation, dimmed). */
    disabled?: boolean;
    /** Translation key under the `common` namespace used to label a
     *  "coming soon" / beta badge next to the item (e.g. `'soon'`). */
    badgeKey?: string;
    /** When true, the item is excluded from the desktop `MainMenu` render
     *  but kept in the role tree so the mobile bottom nav can surface it
     *  (e.g. Profile lives in the avatar dropdown on desktop, in the
     *  bottom-nav capsule on mobile). */
    excludeFromMainMenu?: boolean;
}
interface RawSecondaryMenuItem {
    title: string;
    url: string;
    icon: LucideIcon;
    disabled?: boolean;
    badgeKey?: string;
}
const buildMenuItems = ({ t }: {
    t: (key: string) => string;
}): RawMenuItem[] => [
    { title: t('dashboard'), icon: LayoutDashboard },
    {
        title: t('bookings'),
        icon: CalendarRange,
        subItems: [
            { title: t('calendar'), icon: CalendarDays, url: appRoutes.bookings },
            { title: t('rates'), icon: LineChart, url: appRoutes.bookingsRates },
            { title: t('list'), icon: List, url: appRoutes.bookingsList }
        ]
    },
    {
        title: t('properties'),
        icon: Home,
        subItems: [
            { title: t('properties_all'), icon: List, url: appRoutes.home.properties },
            { title: t('policies'), icon: Shield, url: appRoutes.policies },
            { title: t('taxes'), icon: Receipt, url: appRoutes.taxes }
        ]
    },
    // HIDDEN 2026-07-18 — Messages + reviews items commented out for every role.
    // Surfaces are planned but not yet built. Original code preserved as
    // disabled placeholders so the operator doesn't think the items are
    // broken links when restored. Uncomment both the icon import above
    // AND the two switch cases below to re-enable.
    // { title: t('messages'), icon: MessageSquare, disabled: true, badgeKey: 'soon' },
    // { title: t('reviews'), icon: Star, disabled: true, badgeKey: 'soon' },
    { title: t('reports'), icon: BarChart3 },
    { title: t('channex'), icon: Network },
    {
        title: t('users'),
        icon: Users2,
        subItems: [
            { title: t('users'), icon: ContactRound, url: appRoutes.users.list },
            { title: t('invitations'), icon: Mail, url: appRoutes.users.invitations },
            { title: t('groups'), icon: Building2, url: appRoutes.users.groups }
        ]
    },
    // Profile — desktop MainMenu surfaces the avatar dropdown's profile
    // entry via `nav-user.tsx`, not this list. The bottom nav resolver
    // (`resolveBottomNavItems`) keeps the Profile leaf for mobile by
    // accepting the icon across both roles; the desktop MainMenu below
    // filters it out via `excludeFromMainMenu`. Single source of truth:
    // the icon is still defined here.
    { title: t('profile'), icon: UserPen, url: appRoutes.profile, excludeFromMainMenu: true }
];
const withUrl = (item: RawMenuItem, url: string) => ({ ...item, url });
export const managerMenuItems = ({ t }: {
    t: (key: string) => string;
}) => ({
    menuItems: buildMenuItems({ t }).map((item) => {
        throw new Error("public-skeleton: not implemented");
    }),
    // HIDDEN 2026-07-18 — Billing footer entry commented out for every role.
    // Footer (originally billing only). Uncomment + restore the
    // CreditCard import above to re-enable.
    secondaryMenuItems: [
    // {
    //     title: t('billing'),
    //     url: appRoutes.home.billing,
    //     icon: CreditCard,
    //     disabled: true,
    //     badgeKey: 'soon'
    // }
    ] as RawSecondaryMenuItem[]
});
export const clientMenuItems = ({ t }: {
    t: (key: string) => string;
}) => ({
    menuItems: buildMenuItems({ t })
        // Hide staff-only entries (channex, integrations, users) from clients.
        .filter((item) => item.icon !== Network && item.icon !== Users2)
        .map((item) => {
        throw new Error("public-skeleton: not implemented");
    }),
    secondaryMenuItems: [
    // HIDDEN 2026-07-18 — billing footer entry commented out for every role.
    // {
    //     title: t('billing'),
    //     url: appRoutes.home.billing,
    //     icon: CreditCard,
    //     disabled: true,
    //     badgeKey: 'soon'
    // }
    ] as RawSecondaryMenuItem[]
});
export type { RawMenuItem, RawSubMenuItem, RawSecondaryMenuItem };
/** Flat item shape consumed by the iOS-26-style floating bottom nav.
 *  Each item maps 1:1 to a `<Link>` in the capsule; sub-items travel
 *  with the parent so the active item can morph the capsule into a
 *  segmented row above the icons (Apple-Music / App-Store pattern). */
export interface BottomNavSubItem {
    title: string;
    icon: LucideIcon;
    href: string;
}
export interface BottomNavItem {
    title: string;
    icon: LucideIcon;
    href: string;
    /** Populated when the parent had sub-items. The active parent's
     *  sub-list surfaces as chips inside the capsule. */
    subItems?: BottomNavSubItem[];
}
/** Reduce the role-aware menu tree to the 4–6 destinations the bottom
 *  capsule surfaces on mobile. Rules:
 *   1. Disabled entries are skipped.
 *   2. A non-placeholder top-level `url` wins.
 *   3. Otherwise fall back to the first sub-item (Bookings → Calendar,
 *      Properties → All Properties, Users → List).
 *   4. Items that resolve to no usable href are dropped.
 *   5. When the original parent had sub-items, those sub-items travel
 *      along so the active item can render a chip row. */
export function resolveBottomNavItems(items: RawMenuItem[]): BottomNavItem[] {
    throw new Error("public-skeleton: not implemented");
}

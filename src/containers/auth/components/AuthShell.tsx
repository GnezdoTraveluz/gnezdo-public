import { LocaleSwitcher } from '@/components/locale-switcher';
import { AuthImagePanel, type AuthImagePanelProps } from '@/containers/auth/components/AuthImagePanel';
import { cn } from '@/lib/utils';
export type ImagePosition = 'left' | 'right';
interface AuthShellProps extends Omit<AuthImagePanelProps, 'position'> {
    /**
     * Which side the image panel occupies on desktop.
     * - 'left'  → sign-in (returning users see brand first)
     * - 'right' → sign-up (mirrored — visual rhythm between the two pages)
     */
    imagePosition?: ImagePosition;
    children: React.ReactNode;
}
/**
 * Two-column split layout for /sign-in and /sign-up.
 *
 * Desktop (≥lg): image + form side-by-side, image width 50% via grid.
 * Mobile (<lg):  form fills the entire viewport — no decorative banner.
 *                2026 mobile auth convention is form-first; hero imagery
 *                is dropped on small screens because it adds visual noise
 *                without earning its place (image = form distraction on
 *                narrow viewports). The brand presence on mobile comes
 *                from the form chrome, locale switcher, and the desktop
 *                image panel — not a duplicate mobile banner.
 *
 * Locale switcher is rendered inside the form card by `AuthFormPanel`
 * (right of the wordmark), not here — keeps it inside the form
 * viewport at every breakpoint and removes the scroll-to-reach gap
 * that the floating placement produced on mobile.
 */
export function AuthShell({ imagePosition = 'left', imageUrl, imageAlt, imageTitle, imageBullets, children }: AuthShellProps) {
    throw new Error("public-skeleton: not implemented");
}

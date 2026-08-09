// TODO: replace the raster assets with an SVG wordmark and an SVG mark to
// remove pixel scaling. See DESIGN.md §3.
//
// Asset split:
// - `logo_exp.png` (1800×578 PNG, ~3.1:1 rectangle, no white padding
//   around the wordmark) — used by the `wordmark` variant. Sized edge-to-
//   edge to the canvas, so it slots cleanly above the form card's title
//   without an extra box of white around the letters.
// - `logo.jpg` (1080×1080 JPG, square, wordmark centered on a white
//   canvas) — used by the `mark` variant for the sidebar's square crop.
//
// Render notes:
// - This component renders a plain raster element (not the next/image
//   wrapper) because Next.js 16.2.x has an open image-optimizer bug
//   (vercel/next.js#88873) that returns 400 for the optimizer endpoint.
//   See the same note at the top of `containers/auth/components/AuthImagePanel.tsx`.
// - Used by both `containers/auth` (auth pages) and `containers/mainMenu`
//   (sidebar — migrated from an inline element in MainMenu.tsx).
import { Link } from '@/i18n/navigation';
import { cn } from '@/lib/utils';
export type LogoVariant = 'wordmark' | 'mark';
export type LogoSize = 'sm' | 'md';
export interface LogoProps {
    variant?: LogoVariant;
    size?: LogoSize;
    /** When set, the logo wraps in a next-intl <Link>. Auth pages pass `/${locale}`; sidebar renders inline (no link). */
    href?: string;
    /** Sets `loading="eager"` + `fetchpriority="high"`. Use for above-the-fold placements (auth forms). */
    priority?: boolean;
    /** Pass-through for spacing/layout — the component ships none. */
    className?: string;
    /** Override or supplement the alt text. */
    alt?: string;
}
const SIZE_CLASSES: Record<LogoVariant, Record<LogoSize, string>> = {
    // wordmark: rectangle wordmark, edge-to-edge canvas. `h-` caps height,
    // width follows the asset ratio (~3.1:1). Width auto so the intrinsic
    // aspect is preserved when scaled.
    wordmark: {
        sm: 'h-4 w-auto',
        md: 'h-6 w-auto'
    },
    // mark: square sidebar crop — fixed width + height, rounded corners.
    mark: {
        sm: 'h-9 w-9 shrink-0 rounded object-contain',
        md: 'h-12 w-12 shrink-0 rounded object-cover'
    }
};
// Pick the right raster asset per variant — see the file-top comment for
// the rationale (logo_exp.png is the rectangular, edge-to-edge wordmark;
// logo.jpg is the square wordmark with white padding, used for the
// sidebar's square crop).
const LOGO_SRC: Record<LogoVariant, string> = {
    wordmark: '/logo_exp.png',
    mark: '/logo.jpg'
};
/**
 * Brand logo. Wordmark or mark variant, two sizes, optional link wrapper.
 * The two variants reference different raster assets by design — the
 * wordmark uses a rectangle wordmark without padding (clean fit on the
 * rectangular auth form card), the mark uses the square wordmark on
 * a square canvas (clean fit on the sidebar's square crop).
 */
export function Logo({ variant = 'wordmark', size = 'md', href, priority = false, className, alt = 'Gnezdo' }: LogoProps) {
    throw new Error("public-skeleton: not implemented");
}

// Plain HTML img element instead of the next/image component because
// Next.js 16.2.x has a known bug (vercel/next.js#88873, still open in
// 16.2.10) where every request to the image optimization endpoint returns
// 400 "url parameter is not allowed" even when remotePatterns is
// configured correctly. The auth hero is a single static asset per page,
// so we lose responsive srcsets and AVIF transcoding — acceptable
// trade-off; revisit when the upstream fix ships.
export interface AuthImagePanelProps {
    imageUrl: string;
    imageAlt: string;
    imageTitle: string;
    imageBullets: readonly string[];
    /** 'left' | 'right' — kept for future asymmetric overlays. */
    position: 'left' | 'right';
}
/**
 * Image panel used on the auth pages (desktop only).
 *
 * Full-height image absolutely positioned to fill the panel with a dark
 * gradient overlay so the headline + bullets stay legible regardless of
 * the photo's tonal range.
 *
 * Mobile intentionally ships form-first (no banner) per `AuthShell`'s
 * layout — see `src/containers/auth/components/AuthShell.tsx` for the
 * breakpoint behavior. Form-first mobile is the locked-in design.
 *
 * Brand layer: a Forest-tinted hairline sits above the headline, and the
 * bullet dots use Forest at 80% alpha — both are brand tokens (not new
 * colors), so they don't violate the One Accent Rule (Honey Gold stays
 * only on the form CTA).
 */
export function AuthImagePanel({ imageUrl, imageAlt, imageTitle, imageBullets, position: _position }: AuthImagePanelProps) {
    throw new Error("public-skeleton: not implemented");
}

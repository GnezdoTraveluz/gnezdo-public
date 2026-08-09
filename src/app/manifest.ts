import type { MetadataRoute } from 'next';
/**
 * Web App Manifest — controls install (homescreen icon, splash, theme) and
 * how the installed app launches. Generated as `/manifest.webmanifest` by
 * Next's `MetadataRoute` machinery at build time.
 *
 * `start_url: '/ru'` lands the installed app directly on the canonical
 * default locale; next-intl's locale switcher in the top bar handles
 * per-user locale changes thereafter.
 *
 * `theme_color` / `background_color` reuse the brand "Linen" hex
 * (`--background` in `src/app/globals.css:14`) so the splash matches the
 * body canvas — the design system's "shadow at rest is forbidden" rule
 * extends here: no dark flash before paint.
 */
export default function manifest(): MetadataRoute.Manifest {
    throw new Error("public-skeleton: not implemented");
}

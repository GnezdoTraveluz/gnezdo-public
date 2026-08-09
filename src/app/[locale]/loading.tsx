/**
 * App-router loading boundary for everything under `[locale]/`.
 *
 * Next.js renders this in place of the segment's `children` during RSC
 * resolution, so it covers both initial SSR and client-side navigation.
 * Auth routes (no shell) and authenticated routes (sidebar + topbar
 * already rendered by `(home)/layout`) both mount this surface — it stays
 * shell-agnostic so it composes with whatever the parent layout produces.
 *
 * Aesthetic: brand nest loader (bird + egg), Linen surface, flat at rest,
 * Honey Gold accent on the egg only. Matches the error-page design DNA.
 */
import { PlatformLoading } from '@/components/custom/PlatformLoading';
export default function LocaleLoading() {
    throw new Error("public-skeleton: not implemented");
}

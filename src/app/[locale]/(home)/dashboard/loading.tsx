import { Skeleton } from '@/components/ui/skeleton';
/**
 * App-Router loading boundary for the dashboard route.
 *
 * Next.js wraps the sibling `page.tsx` in `<Suspense>` and renders this
 * file in its place until the page's RSC payload resolves. The shared
 * `(home)/layout.tsx` shell (sidebar + topbar + breadcrumb) stays
 * mounted; only the children slot swaps to this skeleton, which kills
 * the previous "flush" perception on every menu navigation.
 *
 * Mirrors `src/app/[locale]/loading.tsx` (locale-level boundary) so the
 * visual transition is identical regardless of which Suspense boundary
 * catches the navigation. Same Linen surface, Sage Mist border, no
 * drop shadow at rest.
 */
export default function DashboardLoading() {
    throw new Error("public-skeleton: not implemented");
}

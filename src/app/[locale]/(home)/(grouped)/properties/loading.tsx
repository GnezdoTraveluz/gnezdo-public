import { Skeleton } from '@/components/ui/skeleton';
import { PropertiesGrid } from '@/containers/properties/components/PropertiesGrid';
import { PropertiesSkeleton } from '@/containers/properties/components/PropertiesSkeleton';
/**
 * App-Router loading boundary for the properties list route.
 *
 * Mirrors `PropertiesUI`'s first paint (header + filter row + 3-col
 * grid of card skeletons) so the swap to the real content produces
 * zero CLS. The shared `(home)/layout.tsx` shell stays mounted while
 * the page's RSC payload resolves — no more "flush" on every menu
 * click.
 *
 * No i18n here: the only text the screen reader announces is the
 * `aria-label="Loading"` on the status wrapper, kept English to match
 * the existing locale-level boundary (`src/app/[locale]/loading.tsx`).
 */
export default function PropertiesLoading() {
    throw new Error("public-skeleton: not implemented");
}

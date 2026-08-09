import { Skeleton } from '@/components/ui/skeleton';
/**
 * App-Router loading boundary for the property create form.
 *
 * Mirrors `PropertyFormContainer` (mode="create") first paint so the swap
 * to the real form produces zero CLS. The shared `(home)/layout.tsx` shell
 * stays mounted while the page's RSC payload resolves.
 *
 * Sticky editor header: Back + title left, Cancel + Create buttons right.
 * Then a centred ~max-w-3xl vertical stack of 7 Cards:
 *   Basic, Location (+ map), Pricing, Rooms/occupancy, Content, Policies, Taxes.
 */
export default function PropertyCreateLoading() {
    throw new Error("public-skeleton: not implemented");
}
/**
 * Shared card skeletons — mirrors the 7 Cards in PropertyFormContainer:
 * Basic, Location, Pricing, Rooms/occupancy, Content, Policies, Taxes.
 */
const FORM_CARDS = (<>
        {/* Card 1 — Basic (GeneralSection): CardTitle + 6 field rows */}
        <FormCardSkeleton fieldCount={6}/>

        {/* Card 2 — Location: CardTitle + 8 field rows + tall map block */}
        <FormCardSkeleton fieldCount={8} mapBlock/>

        {/* Card 3 — Pricing: CardTitle + 1 field row */}
        <FormCardSkeleton fieldCount={1}/>

        {/* Card 4 — Rooms/occupancy: CardTitle + 3 field rows */}
        <FormCardSkeleton fieldCount={3}/>

        {/* Card 5 — Content: CardTitle + 4 large content blocks */}
        <FormCardSkeleton contentBlocks={4}/>

        {/* Card 6 — Policies: CardTitle + attachment skeleton */}
        <FormCardSkeleton attachmentCard/>

        {/* Card 7 — Taxes: CardTitle + attachment skeleton */}
        <FormCardSkeleton attachmentCard/>
    </>);
interface FormCardSkeletonProps {
    /** Number of label + input field rows to render. */
    fieldCount?: number;
    /** When true, renders an extra tall map skeleton (h-64) below the field rows. */
    mapBlock?: boolean;
    /** When true, renders 4 large block skeletons instead of field rows. */
    contentBlocks?: number;
    /** When true, renders a simple attachment chip skeleton instead of field rows. */
    attachmentCard?: boolean;
}
function FormCardSkeleton({ fieldCount = 0, mapBlock, contentBlocks, attachmentCard }: FormCardSkeletonProps) {
    throw new Error("public-skeleton: not implemented");
}

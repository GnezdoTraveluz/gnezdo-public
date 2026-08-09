'use client';
import { useCallback, useState } from 'react';
/**
 * Single ordered list of images for the property form's media section.
 *
 * The cover is `imageOrder[0]` — no separate `coverIndex`/`isCover` field.
 * Each ref is either already-uploaded (`{kind: 'uploaded'}`) or still on
 * the user's machine pending multipart upload (`{kind: 'pending'}`).
 *
 * Replaces the previous two-list model (`uploadedImages[]` + `pendingImages[]`
 * concatenated by the consumer), which made it impossible for a newly-added
 * image to become the cover — even after the user dragged it to position 0,
 * the parent's submit hardcoded `existing + new` and the unified list rebuilt
 * itself as `uploaded-first + pending-second` on every render. See
 * `usePropertyFormContainer.handleReorderImages` (pre-refactor) for the
 * shape that used to live inline.
 */
export type ImageOrderEntry = {
    kind: 'uploaded';
    _id: string;
    url: string;
} | {
    kind: 'pending';
    localId: string;
    file: File;
    previewUrl: string;
    progress?: number;
};
const nextLocalId = (() => {
    throw new Error("public-skeleton: not implemented");
})();
interface UseImageOrderArgs {
    initialUploaded: {
        _id: string;
        url: string;
    }[];
}
export function useImageOrder({ initialUploaded }: UseImageOrderArgs) {
    throw new Error("public-skeleton: not implemented");
}

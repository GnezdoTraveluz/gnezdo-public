'use client';
import { DndContext, KeyboardSensor, PointerSensor, closestCenter, useSensor, useSensors, type DragEndEvent } from '@dnd-kit/core';
import { SortableContext, arrayMove, rectSortingStrategy, sortableKeyboardCoordinates, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, ImagePlus, Loader2, X } from 'lucide-react';
import { useMemo, useRef } from 'react';
import { cn } from '@/lib/utils';
import { type ImageOrderEntry } from '../../hooks/useImageOrder';
import { validateImageFile } from '../../utils/validateImageFile';
/** Already-uploaded image, shown with its presigned display URL. */
export type UploadedImage = Extract<ImageOrderEntry, {
    kind: 'uploaded';
}>;
/** Locally-selected image pending upload on submit. */
export type PendingImage = Extract<ImageOrderEntry, {
    kind: 'pending';
}>;
interface ImageUploaderLabels {
    dropHint: string;
    types: string;
    uploading: string;
    empty: string;
    remove: (name: string) => string;
    errorUnsupportedType: string;
    errorTooLarge: string;
    dragHandle: string;
    cover: string;
}
interface ImageUploaderProps {
    /**
     * Single ordered list of every image — both already-uploaded and
     * pending. Position 0 is the cover. The parent owns this list and
     * mutates it via the `onReorderImages` / `onRemoveX` callbacks.
     */
    order: ImageOrderEntry[];
    onAddFiles: (files: File[]) => void;
    onRemoveUploaded: (id: string) => void;
    onRemovePending: (localId: string) => void;
    onInvalidFile: (file: File, error: string) => void;
    /** Receives the new id order after a drag-end event. */
    onReorderImages?: (orderedIds: string[]) => void;
    disabled?: boolean;
    labels: ImageUploaderLabels;
}
/**
 * Stateless, controlled dropzone for property images. The parent owns the
 * single `order` list — this component only validates on add, renders
 * previews/progress, and emits callbacks. Upload itself happens in the
 * container on submit.
 *
 * Drag-and-drop reordering via @dnd-kit: order is the unified sortable list.
 * The emitted `onReorderImages` callback returns the new id order. Cover
 * badge anchors to position 0 — a newly-added image can now reach the
 * cover slot because the order list is no longer reconstructed as
 * "uploaded-first + pending-second" on every render.
 */
export function ImageUploader({ order, onAddFiles, onRemoveUploaded, onRemovePending, onInvalidFile, onReorderImages, disabled, labels }: ImageUploaderProps) {
    throw new Error("public-skeleton: not implemented");
}
interface SortableImageTileProps {
    id: string;
    isCover: boolean;
    coverLabel: string;
    dragHandleLabel: string;
    disabled?: boolean;
    onRemove: () => void;
    removeAriaLabel: string;
    children: React.ReactNode;
}
/** Single sortable tile — covers the drag listeners + transform transitions. */
function SortableImageTile({ id, isCover, coverLabel, dragHandleLabel, disabled, onRemove, removeAriaLabel, children }: SortableImageTileProps) {
    throw new Error("public-skeleton: not implemented");
}

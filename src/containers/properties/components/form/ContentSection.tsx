'use client';
import { useLocale, useTranslations } from 'next-intl';
import { FacilitiesSelect } from '@/components/custom/FacilitiesSelect';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { type ImageOrderEntry } from '../../hooks/useImageOrder';
import { FIELD_LIMITS, type PropertyFormValues } from '../../schemas/propertyFormSchema';
import { ImageUploader } from './ImageUploader';
import type { Facility } from '@/api/facilities/types';
import type { Control } from 'react-hook-form';
interface ContentSectionProps {
    control: Control<PropertyFormValues>;
    facilities: Facility[];
    facilitiesLoading?: boolean;
    selectedFacilityIds: string[];
    onFacilitiesChange: (ids: string[]) => void;
    /** Single ordered list — position 0 is the cover image. */
    imageOrder: ImageOrderEntry[];
    onAddImageFiles: (files: File[]) => void;
    onRemoveUploadedImage: (id: string) => void;
    onRemovePendingImage: (localId: string) => void;
    onInvalidImageFile: (file: File, error: string) => void;
    onReorderImages?: (orderedIds: string[]) => void;
}
/**
 * Stateless — description/important-info text fields plus the facilities
 * multi-select and the image uploader. Image and facility state live in
 * the parent container (not in `react-hook-form`), since uploads are
 * orchestrated at submit time.
 *
 * The photos block is wrapped in a `FormField` whose only purpose is to
 * surface a `FormMessage` for the `contentSettings.imageIds` field
 * (e.g. the "Add at least one photo" error raised by the parent
 * container on submit). The `render` doesn't bind an input control —
 * RHF still wires the error to `FormMessage` via the field's name.
 */
export function ContentSection({ control, facilities, facilitiesLoading, selectedFacilityIds, onFacilitiesChange, imageOrder, onAddImageFiles, onRemoveUploadedImage, onRemovePendingImage, onInvalidImageFile, onReorderImages }: ContentSectionProps) {
    throw new Error("public-skeleton: not implemented");
}

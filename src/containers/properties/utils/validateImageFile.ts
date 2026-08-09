const ACCEPTED_IMAGE_TYPES = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp'];
// 10MB — matches Channex's per-photo payload limit (`Maximum allowed payload
// size is 10MB` on `https://staging.channex.io/api/v1`). Photos larger than
// 10MB fail Channex sync with 413 and orphan the property's photo set on
// the OTA side. The FE only catches this synchronously through the cap —
// the on-the-wire chunked upload via `handleMultipartUpload` would happily
// take larger files, but the OTA sync step would reject them.
const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024;
export interface ValidateImageFileResult {
    ok: boolean;
    error?: string;
}
/**
 * Single source of truth for property image validation — used by
 * `ImageUploader` on add. Kept container-local since only the properties
 * image uploader consumes it.
 */
export function validateImageFile(file: File): ValidateImageFileResult {
    throw new Error("public-skeleton: not implemented");
}
export { ACCEPTED_IMAGE_TYPES, MAX_FILE_SIZE_BYTES };

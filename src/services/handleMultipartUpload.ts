import { abortUpload } from '@/api/uploads/abortUpload';
import { createUpload } from '@/api/uploads/createUpload';
import { patchUpload } from '@/api/uploads/patchUpload';
import { updateUpload } from '@/api/uploads/updateUpload';
import { hashFileName } from '@/services/hashFileName';
const CHUNK_SIZE = 5 * 1024 * 1024; // 5MB chunks — R2 minimum part size for multipart upload
export default async function uploadFileMultipart(file: File, setUploadProgress?: (progress: number) => void): Promise<string> {
    throw new Error("public-skeleton: not implemented");
}

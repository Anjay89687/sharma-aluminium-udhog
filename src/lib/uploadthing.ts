import { randomUUID } from "node:crypto";
import { UTApi } from "uploadthing/server";

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
]);

export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;

export function isUploadThingConfigured(): boolean {
  return Boolean(
    process.env.UPLOADTHING_TOKEN && process.env.UPLOADTHING_TOKEN.trim().length > 0
  );
}

function getUTApi(): UTApi {
  if (!isUploadThingConfigured()) {
    throw new Error(
      "UploadThing is not configured. Set UPLOADTHING_TOKEN in environment variables."
    );
  }
  return new UTApi({ token: process.env.UPLOADTHING_TOKEN });
}

export function validateImageFile(file: File): string | null {
  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    return "Invalid file type. Only JPG, PNG, WebP, and AVIF images are allowed.";
  }
  if (file.size <= 0) return "Empty file cannot be uploaded.";
  if (file.size > MAX_UPLOAD_BYTES) {
    return "Image exceeds maximum allowed size of 5 MB.";
  }
  return null;
}

export interface UploadResult {
  url: string;
  publicId: string;
  width: number;
  height: number;
}

export async function uploadImageToUploadThing(
  file: File,
  subfolder: string
): Promise<UploadResult> {
  const utapi = getUTApi();
  const safeSubfolder =
    subfolder.replace(/[^a-z0-9-_]/gi, "").toLowerCase() || "general";
  const safeName =
    file.name.replace(/[^a-z0-9._-]/gi, "_").toLowerCase() || "image.jpg";
  const namedFile = new File([file], `${safeSubfolder}-${randomUUID()}-${safeName}`, {
    type: file.type,
  });

  const [result] = await utapi.uploadFiles([namedFile]);
  if (!result || result.error || !result.data) {
    throw new Error(result?.error?.message || "UploadThing upload failed.");
  }

  return {
    url: result.data.ufsUrl || result.data.url,
    publicId: result.data.key,
    width: 0,
    height: 0,
  };
}

export async function deleteImageFromUploadThing(fileKey: string): Promise<void> {
  if (!fileKey || !isUploadThingConfigured()) return;
  const utapi = getUTApi();
  await utapi.deleteFiles(fileKey);
}

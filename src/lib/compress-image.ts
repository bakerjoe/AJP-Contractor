/**
 * Client-side photo shrinking for the enquiry form. Browser-only — this uses
 * `createImageBitmap` and a canvas, so it must never run on the server.
 *
 * Why compress at all: a customer photographing their gable end sends 3–5MB
 * straight off the phone, and six of those blow past both the serverless
 * request-body cap and any sensible inbox. Re-encoding to a long edge of
 * `PHOTO_MAX_DIMENSION` keeps far more detail than the recipient needs to
 * price a job, at roughly a tenth of the bytes.
 */

import {
  PHOTO_JPEG_QUALITY,
  PHOTO_MAX_DIMENSION,
  MAX_PHOTO_BYTES,
} from "@/lib/enquiry";

export type CompressResult =
  | { ok: true; file: File }
  | { ok: false; reason: string };

/**
 * Resize and re-encode one image.
 *
 * Falls back to the original file when the browser can't decode it — Safari on
 * macOS hands over untouched `.HEIC` files from the picker, and those fail at
 * `createImageBitmap`. (iOS itself converts to JPEG on upload, so this is a
 * desktop-only path.) If the original is small enough to send as-is we do that;
 * otherwise the caller gets a message naming the file.
 */
export async function compressImage(file: File): Promise<CompressResult> {
  if (!file.type.startsWith("image/")) {
    return { ok: false, reason: "that isn't an image file" };
  }

  let bitmap: ImageBitmap;
  try {
    // `from-image` applies the EXIF orientation tag rather than leaving the
    // photo sideways — phone photos are almost always rotated by metadata.
    bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  } catch {
    return file.size <= MAX_PHOTO_BYTES
      ? { ok: true, file }
      : {
          ok: false,
          reason: "this browser can't read that format — try a JPEG or PNG",
        };
  }

  try {
    const scale = Math.min(
      1,
      PHOTO_MAX_DIMENSION / Math.max(bitmap.width, bitmap.height),
    );
    const width = Math.round(bitmap.width * scale);
    const height = Math.round(bitmap.height * scale);

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext("2d");
    if (!ctx) return { ok: false, reason: "couldn't process that image" };
    ctx.drawImage(bitmap, 0, 0, width, height);

    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/jpeg", PHOTO_JPEG_QUALITY),
    );
    if (!blob) return { ok: false, reason: "couldn't process that image" };

    // A small PNG screenshot can come out larger as JPEG — keep whichever wins.
    if (blob.size >= file.size && file.size <= MAX_PHOTO_BYTES) {
      return { ok: true, file };
    }

    return {
      ok: true,
      file: new File([blob], toJpegName(file.name), {
        type: "image/jpeg",
        lastModified: file.lastModified,
      }),
    };
  } finally {
    bitmap.close();
  }
}

/** `roof damage.HEIC` → `roof damage.jpg`, so the attachment name matches it. */
function toJpegName(name: string): string {
  return `${name.replace(/\.[^./\\]+$/, "") || "photo"}.jpg`;
}

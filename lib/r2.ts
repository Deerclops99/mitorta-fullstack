import { getMediaBucket } from "./db";

export { getMediaBucket };

export async function putAvifObject(
    key: string,
    data: ArrayBuffer | Uint8Array,
    customMetadata?: Record<string, string>
): Promise<void> {
    const bucket = await getMediaBucket();
    await bucket.put(key, data, {
        httpMetadata: {
            contentType: "image/avif",
            cacheControl: "public, max-age=31536000, immutable",
        },
        customMetadata,
    });
}

export async function deleteObject(key: string): Promise<void> {
    const bucket = await getMediaBucket();
    await bucket.delete(key);
}
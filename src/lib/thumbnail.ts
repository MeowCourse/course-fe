const DEFAULT_PUBLIC_API_URL = 'https://course-api.itmc.io.vn/';

function buildStorageUrl(objectId?: string): string | undefined {
  if (!objectId) return undefined;

  try {
    const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL?.trim() || DEFAULT_PUBLIC_API_URL;
    return new URL(`storage/get/${encodeURIComponent(objectId)}`, apiBaseUrl).toString();
  } catch {
    return undefined;
  }
}

/**
 * Helper function to build thumbnail image URL from thumbnailId
 * @param thumbnailId - The thumbnail ID from the API
 * @returns The full URL to the thumbnail image
 */
export function getThumbnailUrl(thumbnailId?: string): string | undefined {
  return buildStorageUrl(thumbnailId);
}

/**
 * Alternative version using environment variable for API base URL
 * @param thumbnailId - The thumbnail ID from the API
 * @returns The full URL to the thumbnail image
 */
export function getThumbnailUrlWithEnv(thumbnailId?: string): string | undefined {
  return buildStorageUrl(thumbnailId);
}

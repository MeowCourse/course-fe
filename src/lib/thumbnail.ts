/**
 * Helper function to build thumbnail image URL from thumbnailId
 * @param thumbnailId - The thumbnail ID from the API
 * @returns The full URL to the thumbnail image
 */
export function getThumbnailUrl(thumbnailId?: string): string | undefined {
  if (!thumbnailId) return undefined;
  return `https://course-api.itmc.io.vn/storage/get/${thumbnailId}`;
}

/**
 * Alternative version using environment variable for API base URL
 * @param thumbnailId - The thumbnail ID from the API
 * @returns The full URL to the thumbnail image
 */
export function getThumbnailUrlWithEnv(thumbnailId?: string): string | undefined {
  if (!thumbnailId) return undefined;
  const baseUrl = process.env.NEXT_PUBLIC_STORAGE_URL || 'https://course-api.itmc.io.vn/storage/get';
  return `${baseUrl}/${thumbnailId}`;
}

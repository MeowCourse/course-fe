/**
 * Helper function to build thumbnail image URL from thumbnailId
 * @param thumbnailId - The thumbnail ID from the API
 * @returns The full URL to the thumbnail image
 */
export function getThumbnailUrl(thumbnailId?: string): string | undefined {
  if (!thumbnailId) return undefined;
  return `http://103.118.28.250:9000/course/${thumbnailId}`;
}

/**
 * Alternative version using environment variable for API base URL
 * @param thumbnailId - The thumbnail ID from the API
 * @returns The full URL to the thumbnail image
 */
export function getThumbnailUrlWithEnv(thumbnailId?: string): string | undefined {
  if (!thumbnailId) return undefined;
  const baseUrl = `${process.env.NEXT_PUBLIC_API_URL}/browers/course` || 'http://103.118.28.250/browers/course';
  return `${baseUrl}/${thumbnailId}`;
}

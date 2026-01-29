import { useState, useEffect } from 'react';
import { getMediaFile } from '@/lib/storage.api';

/**
 * Custom hook để tải và quản lý ảnh từ danh sách thumbnailIds
 * @param thumbnailIds - Mảng các thumbnailId cần tải
 * @returns Object chứa các imageUrls (thumbnailId -> blob URL)
 */
export function useImageLoader(thumbnailIds: string[]) {
  const [imageUrls, setImageUrls] = useState<Record<string, string>>({});

  useEffect(() => {
    const loadImages = async () => {
      for (const id of thumbnailIds) {
        if (!imageUrls[id]) {
          try {
            const blob = await getMediaFile(id, 'image');
            const url = URL.createObjectURL(blob);
            setImageUrls((prev) => ({ ...prev, [id]: url }));
          } catch (error) {
            console.error(`Failed to load image for ${id}:`, error);
          }
        }
      }
    };

    if (thumbnailIds.length > 0) {
      loadImages();
    }

    // Cleanup function
    return () => {
      Object.values(imageUrls).forEach((url) => {
        if (url.startsWith('blob:')) {
          URL.revokeObjectURL(url);
        }
      });
    };
  }, [thumbnailIds, imageUrls]);
  return imageUrls;
}
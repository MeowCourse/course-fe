'use client';

import { useState } from 'react';
import { uploadFile } from '@/lib/storage.api';
import { toast } from 'sonner';

interface UseThumbnailUploadOptions {
  onThumbnailIdChange?: (thumbnailId: string) => void;
}

export function useThumbnailUpload({ onThumbnailIdChange }: UseThumbnailUploadOptions = {}) {
  const [thumbnailPreview, setThumbnailPreview] = useState<string | null>(null);
  const [isUploadingThumbnail, setIsUploadingThumbnail] = useState(false);

  const handleThumbnailChange = async (file: File | undefined) => {
    if (file) {
      try {
        setIsUploadingThumbnail(true);

        // Show preview immediately
        const reader = new FileReader();
        reader.onload = (e) => {
          setThumbnailPreview(e.target?.result as string);
        };
        reader.readAsDataURL(file);

        // Upload file to storage
        const uploadResponse = await uploadFile(file);
        onThumbnailIdChange?.(uploadResponse.objectKey);
        toast.success('Upload thumbnail thành công!');
      } catch (error) {
        toast.error('Có lỗi xảy ra khi upload thumbnail');
        console.error('Error uploading thumbnail:', error);
        setThumbnailPreview(null);
        onThumbnailIdChange?.('');
      } finally {
        setIsUploadingThumbnail(false);
      }
    } else {
      setThumbnailPreview(null);
      onThumbnailIdChange?.('');
    }
  };

  const resetThumbnail = () => {
    setThumbnailPreview(null);
    onThumbnailIdChange?.('');
  };

  return {
    thumbnailPreview,
    isUploadingThumbnail,
    handleThumbnailChange,
    resetThumbnail,
  };
}
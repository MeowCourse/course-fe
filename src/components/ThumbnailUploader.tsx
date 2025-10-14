"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useThumbnailUpload } from "@/hooks/useThumbnailUpload";

interface ThumbnailUploaderProps {
  value?: string | null;
  previewUrl?: string | null;
  previewBlob?: Blob | null;
  onChange?: (thumbnailId?: string) => void;
  onChangeBlob?: (blob?: Blob | null) => void;
  upload?: boolean;
  disabled?: boolean;
  inputId?: string;
}

export function ThumbnailUploader({
  value,
  previewUrl,
  previewBlob,
  onChange,
  onChangeBlob,
  upload = true,
  disabled = false,
  inputId = "thumbnail-input",
}: ThumbnailUploaderProps) {
  const { thumbnailPreview, isUploadingThumbnail, handleThumbnailChange, resetThumbnail } = useThumbnailUpload({
    onThumbnailIdChange: (id) => onChange?.(id || undefined),
  });

  const [localBlobUrl, setLocalBlobUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!previewBlob) return;
    const url = URL.createObjectURL(previewBlob);
    setLocalBlobUrl(url);
    return () => {
      URL.revokeObjectURL(url);
      setLocalBlobUrl(null);
    };
  }, [previewBlob]);

  const previewToShow = useMemo(() => {
    if (upload) return thumbnailPreview || previewUrl || undefined;
    return localBlobUrl || previewUrl || undefined;
  }, [upload, thumbnailPreview, previewUrl, localBlobUrl]);

  const handleFileChange = (file?: File) => {
    if (!file) return;
    if (upload) {
      handleThumbnailChange(file);
      return;
    }
    onChangeBlob?.(file);
    const url = URL.createObjectURL(file);
    setLocalBlobUrl(url);
  };

  const handleClear = () => {
    if (upload) {
      resetThumbnail();
      onChange?.(undefined);
      return;
    }
    onChangeBlob?.(null);
    if (localBlobUrl) {
      URL.revokeObjectURL(localBlobUrl);
      setLocalBlobUrl(null);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Thumbnail</CardTitle>
      </CardHeader>
      <CardContent>
        {!previewToShow && (
          <div className="flex flex-col items-center gap-4">
            <Label htmlFor={inputId} className="w-full">
              <div className={`flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-muted/50 ${isUploadingThumbnail || disabled ? 'opacity-50 cursor-not-allowed' : ''}`}>
                <Upload className="w-8 h-8 mb-2 text-muted-foreground" />
                <div className="text-sm">{isUploadingThumbnail ? 'Đang upload...' : 'Click hoặc kéo thả để upload thumbnail'}</div>
                <div className="text-xs text-muted-foreground">PNG, JPG (MAX. 5MB)</div>
              </div>
            </Label>
            <Input
              id={inputId}
              type="file"
              accept="image/*"
              className="hidden"
              disabled={isUploadingThumbnail || disabled}
              onChange={(e) => {
                const file = e.target.files?.[0];
                handleFileChange(file);
                e.currentTarget.value = '';
              }}
            />
          </div>
        )}
        {previewToShow && (
          <div className="relative">
            <Image src={previewToShow} alt="Thumbnail preview" className="w-full h-32 object-cover rounded-lg" width={640} height={320} />
            <div className="absolute top-2 right-2 flex items-center gap-2">
              <Button size="sm" variant="ghost" onClick={handleClear}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

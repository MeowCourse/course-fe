"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { DialogFooter } from "@/components/ui/dialog";
import { UseFormReturn } from "react-hook-form";
import { CreateCourse } from "../schema";
import { useThumbnailUpload } from "@/hooks/useThumbnailUpload";
import { Upload, X } from "lucide-react";
import Image from "next/image";

interface CourseFormProps {
  form: UseFormReturn<CreateCourse>;
  onSubmit: (data: CreateCourse) => void;
  loading: boolean;
  isEdit?: boolean;
}

export function CourseForm({ form, onSubmit, loading, isEdit = false }: CourseFormProps) {
  const { thumbnailPreview, isUploadingThumbnail, handleThumbnailChange, resetThumbnail } = useThumbnailUpload({
    onThumbnailIdChange: (id) => form.setValue('thumbnailId', id),
  });
  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="title">Tên khóa học</Label>
          <Input
            id="title"
            {...form.register("title", { required: true })}
            placeholder="Nhập tên khóa học"
          />
        </div>
        
        <div className="grid gap-2">
          <Label htmlFor="description">Mô tả</Label>
          <Textarea
            id="description"
            {...form.register("description", { required: true })}
            placeholder="Nhập mô tả khóa học"
            rows={3}
          />
        </div>
        
        <div className="grid gap-2">
          <Label htmlFor="headline">Headline</Label>
          <Input
            id="headline"
            {...form.register("headline", { required: true })}
            placeholder="Mô tả ngắn gọn về khóa học"
          />
        </div>

        <div className="grid gap-2">
          <Label>Thumbnail</Label>
          <div className="space-y-4">
            {/* Hiển thị input upload chỉ khi KHÔNG có preview */}
            {!form.watch('thumbnailId') && (
              <div className="flex items-center justify-center w-full">
                <label
                  htmlFor="thumbnail-input"
                  className={`flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 ${
                    isUploadingThumbnail ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                >
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <Upload className="w-8 h-8 mb-4 text-gray-500" />
                    <p className="mb-2 text-sm text-gray-500">
                      <span className="font-semibold">
                        {isUploadingThumbnail ? 'Đang upload...' : 'Click để upload'}
                      </span>{' '}
                      thumbnail
                    </p>
                    <p className="text-xs text-gray-500">PNG, JPG (MAX. 5MB)</p>
                  </div>
                </label>

                <Input
                  id="thumbnail-input"
                  type="file"
                  className="hidden"
                  accept="image/*"
                  disabled={isUploadingThumbnail}
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    handleThumbnailChange(file);
                    e.currentTarget.value = '';
                  }}
                />
              </div>
            )}

            {/* Hiển thị preview khi có ảnh */}
            {form.watch('thumbnailId') && (
              <div className="relative">
                <Image
                  src={thumbnailPreview || ''}
                  alt="Thumbnail preview"
                  className="w-full h-32 object-cover rounded-lg"
                  width={320}
                  height={128}
                />
                <Button
                  type="button"
                  variant="destructive"
                  size="sm"
                  className="absolute top-2 right-2"
                  onClick={() => handleThumbnailChange(undefined)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>
        </div>

        <div className="grid gap-2">
          <Label htmlFor="tags">Tags</Label>
          <Input
            id="tags"
            {...form.register("tags")}
            placeholder="Nhập tags cách nhau bởi dấu phẩy"
            onChange={(e) => {
              const tags = e.target.value.split(',').map(tag => tag.trim()).filter(tag => tag);
              form.setValue("tags", tags);
            }}
          />
        </div>

        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            id="isPublic"
            {...form.register("isPublic")}
            className="rounded"
          />
          <Label htmlFor="isPublic">Công khai khóa học</Label>
        </div>
      </div>
      
      <DialogFooter>
        <Button type="submit" disabled={loading}>
          {isEdit ? 'Cập nhật khóa học' : 'Tạo khóa học'}
        </Button>
      </DialogFooter>
    </form>
  );
}


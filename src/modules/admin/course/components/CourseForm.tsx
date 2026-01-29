"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { DialogFooter } from "@/components/ui/dialog";
import { UseFormReturn } from "react-hook-form";
import { useState } from "react";
import Image from "next/image";
import { getThumbnailUrl } from "@/lib/thumbnail";

interface CourseFormData {
  title: string;
  description: string;
  instructor: string;
  duration: string;
  level: string;
  price: number;
  category: string;
  status: string;
  thumbnail?: File;
}

interface CourseFormProps {
  form: UseFormReturn<CourseFormData>;
  onSubmit: (data: CourseFormData) => void;
  loading: boolean;
  isEdit?: boolean;
  currentThumbnail?: string;
}

export function CourseForm({ form, onSubmit, loading, isEdit = false, currentThumbnail }: CourseFormProps) {
  const [thumbnailPreview, setThumbnailPreview] = useState<string | null>(
    currentThumbnail && currentThumbnail.startsWith('http') ? currentThumbnail : 
    currentThumbnail ? getThumbnailUrl(currentThumbnail) ?? null : null
  );

  const handleThumbnailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        alert('Vui lòng chọn một tệp hình ảnh');
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('Kích thước tệp không được vượt quá 5MB');
        return;
      }

      form.setValue('thumbnail', file);

      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setThumbnailPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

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
          <Label htmlFor="thumbnail">Ảnh thu nhỏ</Label>
          <div className="flex flex-col gap-3">
            <Input
              id="thumbnail"
              type="file"
              accept="image/*"
              onChange={handleThumbnailChange}
              disabled={loading}
              className="cursor-pointer"
            />
            {thumbnailPreview && (
              <div className="relative w-full h-40 border rounded-lg overflow-hidden">
                <Image
                  src={thumbnailPreview}
                  alt="Thumbnail preview"
                  fill
                  className="object-cover"
                />
              </div>
            )}
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="grid gap-2">
            <Label htmlFor="instructor">Giảng viên</Label>
            <Input
              id="instructor"
              {...form.register("instructor", { required: true })}
              placeholder="Tên giảng viên"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="duration">Thời lượng</Label>
            <Input
              id="duration"
              {...form.register("duration", { required: true })}
              placeholder="VD: 10 tuần"
            />
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="grid gap-2">
            <Label htmlFor="level">Cấp độ</Label>
            <Select
              onValueChange={(value) => form.setValue("level", value)}
              defaultValue={form.getValues("level")}
            >
              <SelectTrigger>
                <SelectValue placeholder="Chọn cấp độ" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="beginner">Cơ bản</SelectItem>
                <SelectItem value="intermediate">Trung cấp</SelectItem>
                <SelectItem value="advanced">Nâng cao</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="price">Giá (VND)</Label>
            <Input
              id="price"
              type="number"
              {...form.register("price", { required: true, valueAsNumber: true })}
              placeholder="0"
            />
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="grid gap-2">
            <Label htmlFor="category">Danh mục</Label>
            <Select
              onValueChange={(value) => form.setValue("category", value)}
              defaultValue={form.getValues("category")}
            >
              <SelectTrigger>
                <SelectValue placeholder="Chọn danh mục" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="programming">Lập trình</SelectItem>
                <SelectItem value="design">Thiết kế</SelectItem>
                <SelectItem value="business">Kinh doanh</SelectItem>
                <SelectItem value="marketing">Marketing</SelectItem>
                <SelectItem value="language">Ngoại ngữ</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="status">Trạng thái</Label>
            <Select
              onValueChange={(value) => form.setValue("status", value)}
              defaultValue={form.getValues("status")}
            >
              <SelectTrigger>
                <SelectValue placeholder="Chọn trạng thái" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="draft">Nháp</SelectItem>
                <SelectItem value="published">Đã xuất bản</SelectItem>
                <SelectItem value="archived">Lưu trữ</SelectItem>
              </SelectContent>
            </Select>
          </div>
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

export type { CourseFormData };


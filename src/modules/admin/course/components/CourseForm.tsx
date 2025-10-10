"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { DialogFooter } from "@/components/ui/dialog";
import { UseFormReturn } from "react-hook-form";
import { CreateCourse } from "../create-course.types";

interface CourseFormProps {
  form: UseFormReturn<CreateCourse>;
  onSubmit: (data: CreateCourse) => void;
  loading: boolean;
  isEdit?: boolean;
}

export function CourseForm({ form, onSubmit, loading, isEdit = false }: CourseFormProps) {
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
          <Label htmlFor="thumbnailId">Thumbnail ID</Label>
          <Input
            id="thumbnailId"
            {...form.register("thumbnailId", { required: true })}
            placeholder="ID của ảnh thumbnail"
          />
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


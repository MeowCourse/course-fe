"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useAppDispatch } from "@/store/hooks";
import type { AppDispatch } from "@/store";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Plus } from "lucide-react";
import { isAdmin } from "@/lib/auth-utils";
import { CreateCourse as CreateCourseType } from "../schema";
import { createCourse } from "@/modules/admin/course";
import { toast } from "sonner";

interface CreateCourseDialogProps {
  onSuccess?: () => void;
}

export default function CreateCourseDialog({ onSuccess }: CreateCourseDialogProps) {
  const dispatch = useAppDispatch() as AppDispatch;
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);

  const form = useForm<CreateCourseType>({
    defaultValues: {
      title: "",
      description: "",
      headline: "",
      tags: [],
      isPublic: true,
      thumbnailId: "",
      chapters: [],
    } as Partial<CreateCourseType>,
  });

  const { register, handleSubmit, reset, setValue, watch } = form;

  const onPickFile = (file?: File) => {
    if (!file) return setThumbnailFile(null);
    if (!file.type.startsWith("image/")) {
      toast.error("Vui lòng chọn file ảnh hợp lệ (jpg/png)");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Kích thước file không được vượt quá 5MB");
      return;
    }
    setThumbnailFile(file);
  };

  const onSubmit = async (data: CreateCourseType) => {
    try {
      setLoading(true);
      const formData = new FormData();
      const payload = { ...data } as any;
      if (!payload.tags) payload.tags = [];
      if (!payload.chapters) payload.chapters = [];

      formData.append("payload", JSON.stringify(payload));
      if (thumbnailFile) {
        formData.append("file", thumbnailFile);
      }

      console.log("FormData:", Object.fromEntries(formData.entries()));

      const resultAction = await dispatch(createCourse(formData) as any).unwrap();

      toast.success("Tạo khóa học thành công");
      setOpen(false);
      reset();
      setThumbnailFile(null);
      onSuccess?.();
      return resultAction;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      toast.error("Tạo khóa học thất bại: " + message);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!isAdmin()) return null;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Tạo khóa học mới
        </Button>
      </DialogTrigger>

      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Tạo khóa học mới</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid gap-2">
            <label className="text-sm font-medium">Tiêu đề</label>
            <input
              {...register("title", { required: true })}
              placeholder="Nhập tên khóa học"
              className="input"
            />
          </div>

          <div className="grid gap-2">
            <label className="text-sm font-medium">Headline</label>
            <input
              {...register("headline")}
              placeholder="Mô tả ngắn"
              className="input"
            />
          </div>

          <div className="grid gap-2">
            <label className="text-sm font-medium">Mô tả</label>
            <textarea
              {...register("description")}
              rows={4}
              placeholder="Mô tả chi tiết"
              className="textarea"
            />
          </div>

          <div className="grid gap-2">
            <label className="text-sm font-medium">Tags (phân cách bằng dấu phẩy)</label>
            <input
              value={(watch("tags") || []).join(",")}
              onChange={(e) => setValue("tags", e.target.value.split(",").map(s => s.trim()).filter(Boolean))}
              placeholder="React, TypeScript"
              className="input"
            />
          </div>

          <div className="grid gap-2">
            <label className="text-sm font-medium">Thumbnail (tùy chọn)</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => onPickFile(e.target.files?.[0])}
              className="file-input"
            />
            {thumbnailFile && (
              <div className="text-sm text-muted-foreground">{thumbnailFile.name}</div>
            )}
          </div>

          <div className="flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={() => { setOpen(false); reset(); setThumbnailFile(null); }}>
              Hủy
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Đang tạo..." : "Tạo khóa học"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
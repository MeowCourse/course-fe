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
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { ThumbnailUploader } from "@/components/ThumbnailUploader";

interface CreateCourseDialogProps {
  onSuccess?: () => void;
}

export default function CreateCourseDialog({ onSuccess }: CreateCourseDialogProps) {
  const dispatch = useAppDispatch() as AppDispatch;
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [thumbnailBlob, setThumbnailBlob] = useState<Blob | null>(null);

  const form = useForm<CreateCourseType>({
    defaultValues: {
      title: "",
      description: "",
      headline: "",
      tags: [],
      isPublic: true,
      thumbnailId: undefined,
      chapters: [],
    } as Partial<CreateCourseType>,
  });

  const { control, handleSubmit, setValue, watch, reset } = form;

  const onSubmit = async (data: CreateCourseType) => {
    try {
      setLoading(true);

      const payload = { ...data } as any;
      if (!payload.tags) payload.tags = [];
      if (!payload.chapters) payload.chapters = [];

      const formData = new FormData();
      formData.append("payload", JSON.stringify(payload));

      if (thumbnailBlob) {
        const fileToUpload = thumbnailBlob instanceof File
          ? thumbnailBlob
          : new File([thumbnailBlob], "thumbnail.jpg", { type: (thumbnailBlob as Blob).type || "image/jpeg" });
        formData.append("file", fileToUpload);
      }

      console.log("Creating course payload:", payload);
      console.log("FormData entries:", Object.fromEntries(formData.entries()));

      const result = await dispatch(createCourse(formData) as any).unwrap();

      toast.success("Tạo khóa học thành công");
      setOpen(false);
      reset();
      setThumbnailBlob(null);
      onSuccess?.();
      return result;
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
    <Dialog open={open} onOpenChange={(v) => { setOpen(v); if (!v) { reset(); setThumbnailBlob(null); } }}>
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

        <Form {...form}>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tiêu đề</FormLabel>
                  <FormControl>
                    <Input placeholder="Nhập tên khóa học" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={control}
              name="headline"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Headline</FormLabel>
                  <FormControl>
                    <Input placeholder="Mô tả ngắn" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Mô tả</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Mô tả chi tiết" rows={4} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={control}
              name="tags"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tags (phân cách bằng dấu phẩy)</FormLabel>
                  <FormControl>
                    <Input
                      value={(field.value || []).join(",")}
                      onChange={(e) => field.onChange(e.target.value.split(",").map((s: string) => s.trim()).filter(Boolean))}
                      placeholder="React, TypeScript"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={control}
              name="thumbnailId"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <ThumbnailUploader
                      value={field.value}
                      previewBlob={thumbnailBlob}
                      onChange={(id) => setValue("thumbnailId" as any, id)}
                      onChangeBlob={(b) => setThumbnailBlob(b || null)}
                      upload={false}
                      inputId="create-course-thumbnail"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={control}
              name="isPublic"
              render={({ field }) => (
                <FormItem className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <FormLabel>Công khai</FormLabel>
                  </div>
                  <FormControl>
                    <Switch checked={field.value} onCheckedChange={field.onChange as any} />
                  </FormControl>
                </FormItem>
              )}
            />

            <div className="flex justify-end items-center gap-2">
              <Button type="button" variant="outline" onClick={() => { setOpen(false); reset(); setThumbnailBlob(null); }} disabled={loading}>
                Hủy
              </Button>
              <Button type="submit" disabled={loading}>
                {loading ? 'Đang tạo...' : 'Tạo khóa học'}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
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
import { CreateCourse } from "../create-course.types";
import { CourseForm } from "./CourseForm";

interface CreateCourseDialogProps {
  onSuccess?: () => void;
}

export function CreateCourseDialog({ onSuccess }: CreateCourseDialogProps) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const form = useForm<CreateCourse>({
    defaultValues: {
      title: "",
      description: "",
      tags: [],
      isPublic: true,
      thumbnailId: "",
      headline: ""
    }
  });

  const handleSubmit = async (data: CreateCourse) => {
    try {
      setLoading(true);
      // TODO: Implement course creation logic
      console.log("Creating course:", data);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setOpen(false);
      form.reset();
      onSuccess?.();
    } catch (error) {
      console.error("Error creating course:", error);
    } finally {
      setLoading(false);
    }
  };

  if (!isAdmin()) {
    return null;
  }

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
        <CourseForm
          form={form}
          onSubmit={handleSubmit}
          loading={loading}
        />
      </DialogContent>
    </Dialog>
  );
}
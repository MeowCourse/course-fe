"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { DialogFooter } from "@/components/ui/dialog";
import { UseFormReturn } from "react-hook-form";

interface CourseFormData {
  title: string;
  description: string;
  instructor: string;
  duration: string;
  level: string;
  price: number;
  category: string;
  status: string;
}

interface CourseFormProps {
  form: UseFormReturn<CourseFormData>;
  onSubmit: (data: CourseFormData) => void;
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
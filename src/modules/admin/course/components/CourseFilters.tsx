"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { CourseForm, CourseFormData } from "./CourseForm";
import { UseFormReturn } from "react-hook-form";

interface CourseFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  statusFilter: string;
  onStatusFilterChange: (value: string) => void;
  levelFilter: string;
  onLevelFilterChange: (value: string) => void;
  categoryFilter: string;
  onCategoryFilterChange: (value: string) => void;
  onRefresh: () => void;
  loading: boolean;
  dialogOpen: boolean;
  onDialogOpenChange: (open: boolean) => void;
  form: UseFormReturn<CourseFormData>;
  onCreateCourse: (data: CourseFormData) => void;
}

export function CourseFilters({
  search,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  levelFilter,
  onLevelFilterChange,
  categoryFilter,
  onCategoryFilterChange,
  onRefresh,
  loading,
  dialogOpen,
  onDialogOpenChange,
  form,
  onCreateCourse
}: CourseFiltersProps) {
  return (
    <div className="space-y-4 mb-6">
      <div className="flex items-center gap-2">
        <Input
          placeholder="Tìm kiếm khóa học..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="flex-1"
        />
        <Button onClick={onRefresh} disabled={loading} variant="outline">
          Làm mới
        </Button>
        <Dialog open={dialogOpen} onOpenChange={onDialogOpenChange}>
          <DialogTrigger asChild>
            <Button className="whitespace-nowrap">
              Thêm khóa học
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Thêm khóa học mới</DialogTitle>
              <DialogDescription>
                Điền thông tin khóa học mới vào form dưới đây
              </DialogDescription>
            </DialogHeader>
            <CourseForm 
              form={form} 
              onSubmit={onCreateCourse} 
              loading={loading} 
            />
          </DialogContent>
        </Dialog>
      </div>
      
      <div className="flex items-center gap-2">
        <Select value={statusFilter} onValueChange={onStatusFilterChange}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Trạng thái" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tất cả trạng thái</SelectItem>
            <SelectItem value="published">Đã xuất bản</SelectItem>
            <SelectItem value="draft">Nháp</SelectItem>
            <SelectItem value="archived">Lưu trữ</SelectItem>
          </SelectContent>
        </Select>
        
        <Select value={levelFilter} onValueChange={onLevelFilterChange}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Cấp độ" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tất cả cấp độ</SelectItem>
            <SelectItem value="beginner">Cơ bản</SelectItem>
            <SelectItem value="intermediate">Trung cấp</SelectItem>
            <SelectItem value="advanced">Nâng cao</SelectItem>
          </SelectContent>
        </Select>
        
        <Select value={categoryFilter} onValueChange={onCategoryFilterChange}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Danh mục" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tất cả danh mục</SelectItem>
            <SelectItem value="programming">Lập trình</SelectItem>
            <SelectItem value="design">Thiết kế</SelectItem>
            <SelectItem value="business">Kinh doanh</SelectItem>
            <SelectItem value="marketing">Marketing</SelectItem>
            <SelectItem value="language">Ngoại ngữ</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
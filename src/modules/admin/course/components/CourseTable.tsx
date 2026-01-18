"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MoreHorizontal } from "lucide-react";
import { Course } from "@/modules/admin/types/course";

interface CourseTableProps {
  courses: Course[];
  loading: boolean;
  onEdit: (course: Course) => void;
  onDelete: (courseId: string) => void;
  onView?: (courseId: string) => void;
}

const getStatusBadge = (status: string) => {
  switch (status) {
    case 'published':
      return <Badge variant="default">Đã xuất bản</Badge>;
    case 'draft':
      return <Badge variant="secondary">Nháp</Badge>;
    case 'archived':
      return <Badge variant="outline">Lưu trữ</Badge>;
    default:
      return <Badge variant="secondary">{status}</Badge>;
  }
};

const getLevelBadge = (level: string) => {
  switch (level) {
    case 'beginner':
      return <Badge variant="outline">Cơ bản</Badge>;
    case 'intermediate':
      return <Badge variant="secondary">Trung cấp</Badge>;
    case 'advanced':
      return <Badge variant="destructive">Nâng cao</Badge>;
    default:
      return <Badge variant="outline">{level}</Badge>;
  }
};

export function CourseTable({ courses, loading, onEdit, onDelete, onView }: CourseTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left border-b">
            <th className="py-2">Tên khóa học</th>
            <th className="py-2">Giảng viên</th>
            <th className="py-2">Cấp độ</th>
            <th className="py-2">Giá</th>
            <th className="py-2">Trạng thái</th>
            <th className="py-2">Học viên</th>
            <th className="py-2"></th>
          </tr>
        </thead>
        <tbody>
          {courses.map((course) => (
            <tr key={course.id} className="border-b">
              <td className="py-2">
                <div>
                  <div 
                    className="font-medium hover:text-primary cursor-pointer"
                    onClick={() => onView?.(course.id)}
                  >
                    {course.title}
                  </div>
                  <div className="text-xs text-muted-foreground">{course.category}</div>
                </div>
              </td>
              <td className="py-2">{course.instructor.name}</td>
              <td className="py-2">{getLevelBadge(course.level)}</td>
              <td className="py-2">
                {course.price === 0 ? (
                  <Badge variant="outline">Miễn phí</Badge>
                ) : (
                  `${course.price.toLocaleString()} VND`
                )}
              </td>
              <td className="py-2">{getStatusBadge(course.status)}</td>
              <td className="py-2 text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      className="cursor-pointer data-[state=open]:bg-muted text-muted-foreground flex size-8"
                      size="icon"
                    >
                      <MoreHorizontal className="size-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    {onView && (
                      <>
                        <DropdownMenuItem onClick={() => onView(course.id)}>
                          Xem chi tiết
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                      </>
                    )}
                    <DropdownMenuItem onClick={() => onEdit(course)}>
                      Chỉnh sửa
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      className="text-destructive"
                      onClick={() => onDelete(course.id)}
                    >
                      Xóa
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </td>
            </tr>
          ))}
          {courses.length === 0 && !loading && (
            <tr>
              <td colSpan={7} className="py-6 text-center text-muted-foreground">
                Không có khóa học nào
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
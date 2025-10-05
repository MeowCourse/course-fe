"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MoreHorizontal } from "lucide-react";
import { Course } from "@/modules/course/types";

interface CourseTableProps {
  courses: Course[];
  loading: boolean;
  onEdit: (course: Course) => void;
  onDelete: (courseId: string) => void;
}

export function CourseTable({ courses, loading, onEdit, onDelete }: CourseTableProps) {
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
                  <div className="font-medium">{course.title}</div>
                  <div className="text-xs text-muted-foreground">{course.tags.join(', ')}</div>
                </div>
              </td>
              <td className="py-2">{course.createdBy}</td>
              <td className="py-2">
                <Badge variant="outline">N/A</Badge>
              </td>
              <td className="py-2">N/A</td>
              <td className="py-2">
                <Badge variant={course.isPublic ? "default" : "secondary"}>
                  {course.isPublic ? "Công khai" : "Riêng tư"}
                </Badge>
              </td>
              <td className="py-2">
                {course.enrolledCount}
              </td>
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
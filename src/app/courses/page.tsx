"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Search } from "lucide-react";
import { fetchCourses } from "@/modules/course/course.thunks";
import { selectCourse } from "@/modules/course/course.slice";
import type { AppDispatch } from "@/store";
import { CourseCard } from "@/modules/course/components";
import CreateCourseDialog from "@/modules/admin/course/components/CreateCourseDialog";

export default function CoursesPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { courses, loading } = useSelector(selectCourse);


  useEffect(() => {
    dispatch(fetchCourses({}));
  }, [dispatch]);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">Đang tải...</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-4xl font-bold tracking-tight mb-2">Khóa học</h1>
            <p className="text-xl text-muted-foreground">
              Khám phá {courses.length} khóa học chất lượng cao từ các chuyên gia hàng đầu
            </p>
          </div>
          <CreateCourseDialog onSuccess={() => dispatch(fetchCourses({}))} />
        </div>
      </div>

      {/* Results count */}
      <div className="mb-6">
        <p className="text-muted-foreground">
          Hiển thị {courses.length} khóa học
        </p>
      </div>

      {/* Course Grid */}
      <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-6">
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>

      {/* Empty state */}
      {courses.length === 0 && (
        <div className="text-center py-12">
          <div className="mx-auto h-24 w-24 rounded-full bg-muted flex items-center justify-center mb-4">
            <Search className="h-12 w-12 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold mb-2">Không tìm thấy khóa học</h3>
          <p className="text-muted-foreground mb-4">
            Không có khóa học nào được tìm thấy.
          </p>
        </div>
      )}
    </div>
  );
}
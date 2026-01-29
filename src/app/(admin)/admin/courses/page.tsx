"use client";

import { useState, useEffect, useCallback } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { CourseTable, CourseFilters, CourseForm, type CourseFormData } from "@/modules/admin/course/components";
import { Course } from "@/modules/admin/types/course";
import { getCourses, createCourse, updateCourse, deleteCourse, Course as APICourse, Chapter } from "@/modules/admin/course/course.api";
import { getThumbnailUrl } from "@/lib/thumbnail";

export default function CourseManagementPage() {
  const router = useRouter();
  const [courses, setCourses] = useState<Course[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [filterLevel, setFilterLevel] = useState<string>("all");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(false);

  const form = useForm<CourseFormData>({
    defaultValues: {
      title: "",
      description: "",
      instructor: "",
      duration: "",
      level: "beginner",
      price: 0,
      category: "programming",
      status: "draft"
    }
  });

  // Fetch courses from API
  const fetchCourses = useCallback(async () => {
    try {
      setLoading(true);
      const response = await getCourses({
        mode: 'offset',
        page: 1,
        limit: 10
      });
      
      // Map API response to Course type
      const mappedCourses: Course[] = response.data.map((apiCourse: APICourse) => ({
        id: apiCourse.id,
        title: apiCourse.title,
        description: apiCourse.description,
        category: apiCourse.tags?.[0] || "programming",
        level: "beginner" as const, // API doesn't have level, using default
        price: 0, // API doesn't have price, using default
        thumbnail: getThumbnailUrl(apiCourse.thumbnailId) || "/courses/default.jpg",
        instructor: {
          id: apiCourse.createdBy,
          name: "Instructor", // API doesn't provide instructor name
        },
        duration: apiCourse.chapters?.reduce((total: number, chapter: Chapter) => 
          total + (chapter.totalDuration || 0), 0) || 0,
        lessonsCount: apiCourse.chapters?.reduce((total: number, chapter: Chapter) => 
          total + (chapter.lessonMetadata?.length || 0), 0) || 0,
        studentsCount: apiCourse.enrolledCount || 0,
        rating: apiCourse.rating || 0,
        reviewsCount: apiCourse.commentCount || 0,
        tags: apiCourse.tags || [],
        status: apiCourse.isPublic ? "published" as const : "draft" as const,
        createdAt: apiCourse.createdAt,
        updatedAt: apiCourse.updatedAt,
        publishedAt: apiCourse.isPublic ? apiCourse.createdAt : undefined,
      }));

      setCourses(mappedCourses);
    } catch (error) {
      console.error("Failed to fetch courses:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === "all" || course.category === filterCategory;
    const matchesLevel = filterLevel === "all" || course.level === filterLevel;
    const matchesStatus = filterStatus === "all" || course.status === filterStatus;
    return matchesSearch && matchesCategory && matchesLevel && matchesStatus;
  });

  const handleCreateCourse = async (data: CourseFormData) => {
    try {
      setLoading(true);
      
      // Create the course with API
      const newCourse = await createCourse({
        title: data.title,
        description: data.description,
        headline: data.title,
        thumbnail: data.thumbnail, // Pass File object
        isPublic: data.status === "published",
        tags: data.category ? [data.category] : [],
        chapters: []
      });
      
      console.log("Course created successfully:", newCourse);
      
      // Refresh the courses list
      await fetchCourses();
      
      // Close dialog and reset form
      setIsCreateDialogOpen(false);
      form.reset();
    } catch (error) {
      console.error("Failed to create course:", error);
      alert("Không thể tạo khóa học. Vui lòng thử lại.");
    } finally {
      setLoading(false);
    }
  };

  const handleEditCourse = async (data: CourseFormData) => {
    if (!selectedCourse) return;
    try {
      setLoading(true);
      
      // Update the course with API
      const updatedCourse = await updateCourse(selectedCourse.id, {
        title: data.title,
        description: data.description,
        headline: data.title,
        thumbnail: data.thumbnail, // Pass File object if new thumbnail selected
        isPublic: data.status === "published",
        tags: data.category ? [data.category] : [],
      });
      
      console.log("Course updated successfully:", updatedCourse);
      
      // Refresh the courses list
      await fetchCourses();
      
      // Close dialog and reset form
      setIsEditDialogOpen(false);
      form.reset();
      setSelectedCourse(null);
    } catch (error) {
      console.error("Failed to update course:", error);
      alert("Không thể cập nhật khóa học. Vui lòng thử lại.");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCourse = async (courseId: string) => {
    try {
      setLoading(true);
      await deleteCourse(courseId);
      // Refresh the courses list
      await fetchCourses();
    } catch (error) {
      console.error("Failed to delete course:", error);
    } finally {
      setLoading(false);
    }
  };

  const openEditDialog = (course: Course) => {
    setSelectedCourse(course);
    form.reset({
      title: course.title,
      description: course.description,
      instructor: course.instructor.name,
      duration: course.duration.toString(),
      level: course.level,
      price: course.price,
      category: course.category,
      status: course.status
    });
    setIsEditDialogOpen(true);
  };

  const handleRefresh = () => {
    fetchCourses();
    setSearchTerm("");
    setFilterCategory("all");
    setFilterLevel("all");
    setFilterStatus("all");
  };

  const handleViewCourse = (courseId: string) => {
    router.push(`/admin/courses/${courseId}`);
  };


  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-gray-900">Quản lý khóa học</h1>
          <p className="text-gray-600 mt-2 text-base">Tạo, chỉnh sửa và quản lý các khóa học</p>
        </div>

      </div>

      <CourseFilters
        search={searchTerm}
        onSearchChange={setSearchTerm}
        categoryFilter={filterCategory}
        onCategoryFilterChange={setFilterCategory}
        levelFilter={filterLevel}
        onLevelFilterChange={setFilterLevel}
        statusFilter={filterStatus}
        onStatusFilterChange={setFilterStatus}
        onRefresh={handleRefresh}
        loading={loading}
        dialogOpen={isCreateDialogOpen}
        onDialogOpenChange={setIsCreateDialogOpen}
        form={form}
        onCreateCourse={handleCreateCourse}
      />

      <CourseTable
        courses={filteredCourses}
        onEdit={openEditDialog}
        onDelete={handleDeleteCourse}
        onView={handleViewCourse}
        loading={loading}
      />

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl bg-white border-gray-200">
          <DialogHeader>
            <DialogTitle className="text-gray-900 text-xl font-bold">Chỉnh sửa khóa học</DialogTitle>
          </DialogHeader>
          <CourseForm
            form={form}
            onSubmit={handleEditCourse}
            loading={loading}
            currentThumbnail={selectedCourse?.thumbnail}
            isEdit={true}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
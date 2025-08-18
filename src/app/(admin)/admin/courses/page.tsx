"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { CourseTable, CourseFilters, CourseForm, type CourseFormData } from "@/modules/admin/course/components";
import { Course } from "@/modules/admin/types/course";

// Mock data
const mockCourses: Course[] = [
  {
    id: "1",
    title: "Next.js 15 & React 19 từ A-Z",
    description: "Khóa học toàn diện về Next.js và React mới nhất",
    category: "Frontend",
    level: "intermediate",
    price: 1299000,
    originalPrice: 1999000,
    thumbnail: "/courses/nextjs.jpg",
    instructor: {
      id: "inst1",
      name: "Nguyễn Văn A",
      avatar: "/avatars/instructor1.jpg"
    },
    duration: 2400,
    lessonsCount: 68,
    studentsCount: 1234,
    rating: 4.8,
    reviewsCount: 156,
    tags: ["Next.js", "React", "TypeScript"],
    status: "published",
    createdAt: "2024-01-15T10:00:00Z",
    updatedAt: "2024-01-20T15:30:00Z",
    publishedAt: "2024-01-18T09:00:00Z"
  },
  {
    id: "2",
    title: "TypeScript nâng cao trong dự án thực tế",
    description: "Học TypeScript từ cơ bản đến nâng cao với các dự án thực tế",
    category: "Programming",
    level: "advanced",
    price: 999000,
    thumbnail: "/courses/typescript.jpg",
    instructor: {
      id: "inst2",
      name: "Trần Thị B",
      avatar: "/avatars/instructor2.jpg"
    },
    duration: 1800,
    lessonsCount: 45,
    studentsCount: 856,
    rating: 4.9,
    reviewsCount: 89,
    tags: ["TypeScript", "JavaScript", "Programming"],
    status: "published",
    createdAt: "2024-01-10T08:00:00Z",
    updatedAt: "2024-01-25T11:15:00Z",
    publishedAt: "2024-01-12T10:00:00Z"
  },
  {
    id: "3",
    title: "Thiết kế UI hiện đại với Tailwind CSS v4",
    description: "Tạo giao diện đẹp và responsive với Tailwind CSS",
    category: "UI/UX",
    level: "beginner",
    price: 799000,
    thumbnail: "/courses/tailwind.jpg",
    instructor: {
      id: "inst3",
      name: "Lê Văn C",
      avatar: "/avatars/instructor3.jpg"
    },
    duration: 1200,
    lessonsCount: 32,
    studentsCount: 567,
    rating: 4.7,
    reviewsCount: 67,
    tags: ["Tailwind CSS", "CSS", "UI Design"],
    status: "draft",
    createdAt: "2024-01-20T14:00:00Z",
    updatedAt: "2024-01-28T16:45:00Z"
  }
];



export default function CourseManagementPage() {
  const [courses, setCourses] = useState<Course[]>(mockCourses);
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
      const newCourse: Course = {
        id: Date.now().toString(),
        title: data.title,
        description: data.description,
        category: data.category,
        level: data.level as 'beginner' | 'intermediate' | 'advanced',
        price: data.price,
        thumbnail: "/courses/default.jpg",
        instructor: {
          id: "inst1",
          name: data.instructor,
        },
        duration: parseInt(data.duration) || 0,
        lessonsCount: 0,
        studentsCount: 0,
        rating: 0,
        reviewsCount: 0,
        tags: [],
        status: data.status as 'draft' | 'published' | 'archived',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        publishedAt: data.status === "published" ? new Date().toISOString() : undefined,
      };
      setCourses([...courses, newCourse]);
      setIsCreateDialogOpen(false);
      form.reset();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleEditCourse = async (data: CourseFormData) => {
    if (!selectedCourse) return;
    try {
      setLoading(true);
      const updatedCourses = courses.map(course => 
        course.id === selectedCourse.id 
          ? { 
              ...course, 
              title: data.title,
              description: data.description,
              category: data.category,
              level: data.level as 'beginner' | 'intermediate' | 'advanced',
              price: data.price,
              status: data.status as 'draft' | 'published' | 'archived',
              updatedAt: new Date().toISOString() 
            }
          : course
      );
      setCourses(updatedCourses);
      setIsEditDialogOpen(false);
      form.reset();
      setSelectedCourse(null);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCourse = (courseId: string) => {
    setCourses(courses.filter(course => course.id !== courseId));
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
    // In real app, refetch data from API
    setSearchTerm("");
    setFilterCategory("all");
    setFilterLevel("all");
    setFilterStatus("all");
  };



  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Quản lý khóa học</h1>
          <p className="text-muted-foreground">Tạo, chỉnh sửa và quản lý các khóa học</p>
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
        loading={loading}
      />

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Chỉnh sửa khóa học</DialogTitle>
          </DialogHeader>
          <CourseForm
            form={form}
            onSubmit={handleEditCourse}
            loading={loading}
            isEdit={true}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
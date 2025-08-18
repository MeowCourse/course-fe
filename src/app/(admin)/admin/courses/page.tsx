"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Plus, Search, Edit, Trash2, Eye, Filter } from "lucide-react";
import { Course, CourseFormData } from "@/modules/admin/types/course";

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

const categories = ["Frontend", "Backend", "Programming", "UI/UX", "Mobile", "DevOps"];
const levels = ["beginner", "intermediate", "advanced"];
const statuses = ["draft", "published", "archived"];

export default function CourseManagementPage() {
  const [courses, setCourses] = useState<Course[]>(mockCourses);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [formData, setFormData] = useState<CourseFormData>({
    title: "",
    description: "",
    category: "",
    level: "beginner",
    price: 0,
    originalPrice: 0,
    thumbnail: "",
    instructorId: "",
    duration: 0,
    lessonsCount: 0,
    tags: [],
    status: "draft"
  });

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === "all" || course.category === filterCategory;
    const matchesStatus = filterStatus === "all" || course.status === filterStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const handleCreateCourse = () => {
    const newCourse: Course = {
      id: Date.now().toString(),
      ...formData,
      instructor: {
        id: formData.instructorId,
        name: "Instructor Name", // In real app, fetch from instructor ID
      },
      studentsCount: 0,
      rating: 0,
      reviewsCount: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      publishedAt: formData.status === "published" ? new Date().toISOString() : undefined
    };
    setCourses([...courses, newCourse]);
    setIsCreateDialogOpen(false);
    resetForm();
  };

  const handleEditCourse = () => {
    if (!selectedCourse) return;
    const updatedCourses = courses.map(course => 
      course.id === selectedCourse.id 
        ? { ...course, ...formData, updatedAt: new Date().toISOString() }
        : course
    );
    setCourses(updatedCourses);
    setIsEditDialogOpen(false);
    resetForm();
  };

  const handleDeleteCourse = (courseId: string) => {
    setCourses(courses.filter(course => course.id !== courseId));
  };

  const openEditDialog = (course: Course) => {
    setSelectedCourse(course);
    setFormData({
      title: course.title,
      description: course.description,
      category: course.category,
      level: course.level,
      price: course.price,
      originalPrice: course.originalPrice || 0,
      thumbnail: course.thumbnail,
      instructorId: course.instructor.id,
      duration: course.duration,
      lessonsCount: course.lessonsCount,
      tags: course.tags,
      status: course.status
    });
    setIsEditDialogOpen(true);
  };

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      category: "",
      level: "beginner",
      price: 0,
      originalPrice: 0,
      thumbnail: "",
      instructorId: "",
      duration: 0,
      lessonsCount: 0,
      tags: [],
      status: "draft"
    });
    setSelectedCourse(null);
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      draft: "secondary",
      published: "default",
      archived: "destructive"
    } as const;
    return <Badge variant={variants[status as keyof typeof variants]}>{status}</Badge>;
  };

  const getLevelBadge = (level: string) => {
    const variants = {
      beginner: "secondary",
      intermediate: "default",
      advanced: "destructive"
    } as const;
    return <Badge variant={variants[level as keyof typeof variants]}>{level}</Badge>;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Quản lý khóa học</h1>
          <p className="text-muted-foreground">Tạo, chỉnh sửa và quản lý các khóa học</p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Tạo khóa học mới
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Tạo khóa học mới</DialogTitle>
              <DialogDescription>
                Điền thông tin để tạo khóa học mới
              </DialogDescription>
            </DialogHeader>
            <CourseForm 
              formData={formData} 
              setFormData={setFormData} 
              onSubmit={handleCreateCourse}
              onCancel={() => setIsCreateDialogOpen(false)}
            />
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Bộ lọc</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Tìm kiếm khóa học..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8"
                />
              </div>
            </div>
            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Chọn danh mục" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả danh mục</SelectItem>
                {categories.map(category => (
                  <SelectItem key={category} value={category}>{category}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Chọn trạng thái" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả trạng thái</SelectItem>
                {statuses.map(status => (
                  <SelectItem key={status} value={status}>{status}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Course Table */}
      <Card>
        <CardHeader>
          <CardTitle>Danh sách khóa học ({filteredCourses.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Khóa học</TableHead>
                <TableHead>Danh mục</TableHead>
                <TableHead>Cấp độ</TableHead>
                <TableHead>Giá</TableHead>
                <TableHead>Học viên</TableHead>
                <TableHead>Trạng thái</TableHead>
                <TableHead>Thao tác</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCourses.map((course) => (
                <TableRow key={course.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 rounded-lg bg-muted flex items-center justify-center">
                        <Eye className="h-6 w-6 text-muted-foreground" />
                      </div>
                      <div>
                        <div className="font-medium">{course.title}</div>
                        <div className="text-sm text-muted-foreground">
                          {course.lessonsCount} bài học • {Math.round(course.duration / 60)} giờ
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{course.category}</TableCell>
                  <TableCell>{getLevelBadge(course.level)}</TableCell>
                  <TableCell>
                    <div className="font-medium">{course.price.toLocaleString('vi-VN')}₫</div>
                    {course.originalPrice && (
                      <div className="text-sm text-muted-foreground line-through">
                        {course.originalPrice.toLocaleString('vi-VN')}₫
                      </div>
                    )}
                  </TableCell>
                  <TableCell>{course.studentsCount.toLocaleString()}</TableCell>
                  <TableCell>{getStatusBadge(course.status)}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => openEditDialog(course)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteCourse(course.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Chỉnh sửa khóa học</DialogTitle>
            <DialogDescription>
              Cập nhật thông tin khóa học
            </DialogDescription>
          </DialogHeader>
          <CourseForm 
            formData={formData} 
            setFormData={setFormData} 
            onSubmit={handleEditCourse}
            onCancel={() => setIsEditDialogOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}

// Course Form Component
function CourseForm({ 
  formData, 
  setFormData, 
  onSubmit, 
  onCancel 
}: {
  formData: CourseFormData;
  setFormData: (data: CourseFormData) => void;
  onSubmit: () => void;
  onCancel: () => void;
}) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="title">Tiêu đề khóa học</Label>
          <Input
            id="title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="Nhập tiêu đề khóa học"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="category">Danh mục</Label>
          <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
            <SelectTrigger>
              <SelectValue placeholder="Chọn danh mục" />
            </SelectTrigger>
            <SelectContent>
              {categories.map(category => (
                <SelectItem key={category} value={category}>{category}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Mô tả</Label>
        <Textarea
          id="description"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          placeholder="Nhập mô tả khóa học"
          rows={3}
        />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="level">Cấp độ</Label>
          <Select value={formData.level} onValueChange={(value: any) => setFormData({ ...formData, level: value })}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {levels.map(level => (
                <SelectItem key={level} value={level}>{level}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="price">Giá (VNĐ)</Label>
          <Input
            id="price"
            type="number"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
            placeholder="0"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="originalPrice">Giá gốc (VNĐ)</Label>
          <Input
            id="originalPrice"
            type="number"
            value={formData.originalPrice}
            onChange={(e) => setFormData({ ...formData, originalPrice: Number(e.target.value) })}
            placeholder="0"
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="duration">Thời lượng (phút)</Label>
          <Input
            id="duration"
            type="number"
            value={formData.duration}
            onChange={(e) => setFormData({ ...formData, duration: Number(e.target.value) })}
            placeholder="0"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="lessonsCount">Số bài học</Label>
          <Input
            id="lessonsCount"
            type="number"
            value={formData.lessonsCount}
            onChange={(e) => setFormData({ ...formData, lessonsCount: Number(e.target.value) })}
            placeholder="0"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="status">Trạng thái</Label>
          <Select value={formData.status} onValueChange={(value: any) => setFormData({ ...formData, status: value })}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {statuses.map(status => (
                <SelectItem key={status} value={status}>{status}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="thumbnail">URL hình ảnh</Label>
        <Input
          id="thumbnail"
          value={formData.thumbnail}
          onChange={(e) => setFormData({ ...formData, thumbnail: e.target.value })}
          placeholder="https://example.com/image.jpg"
        />
      </div>

      <div className="flex justify-end gap-2 pt-4">
        <Button variant="outline" onClick={onCancel}>
          Hủy
        </Button>
        <Button onClick={onSubmit}>
          Lưu
        </Button>
      </div>
    </div>
  );
}
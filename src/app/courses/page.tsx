"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Star, Clock, Users, Play, BookOpen } from "lucide-react";
import { Course } from "@/modules/admin/types/course";
import Link from "next/link";

// Mock data - same as admin page for consistency
const mockCourses: Course[] = [
  {
    id: "1",
    title: "Next.js 15 & React 19 từ A-Z",
    description: "Khóa học toàn diện về Next.js và React mới nhất. Học cách xây dựng ứng dụng web hiện đại với các tính năng mới nhất của Next.js 15 và React 19.",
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
    description: "Học TypeScript từ cơ bản đến nâng cao với các dự án thực tế. Nắm vững type system, generics, decorators và các pattern phổ biến.",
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
    description: "Tạo giao diện đẹp và responsive với Tailwind CSS. Học cách sử dụng utility classes, components và các tính năng mới của v4.",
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
    status: "published",
    createdAt: "2024-01-20T14:00:00Z",
    updatedAt: "2024-01-28T16:45:00Z",
    publishedAt: "2024-01-22T10:00:00Z"
  },
  {
    id: "4",
    title: "Node.js & Express API Development",
    description: "Xây dựng RESTful API mạnh mẽ với Node.js và Express. Học về authentication, database integration và best practices.",
    category: "Backend",
    level: "intermediate",
    price: 1199000,
    originalPrice: 1599000,
    thumbnail: "/courses/nodejs.jpg",
    instructor: {
      id: "inst4",
      name: "Phạm Văn D",
      avatar: "/avatars/instructor4.jpg"
    },
    duration: 2100,
    lessonsCount: 55,
    studentsCount: 923,
    rating: 4.6,
    reviewsCount: 134,
    tags: ["Node.js", "Express", "API", "MongoDB"],
    status: "published",
    createdAt: "2024-01-05T09:00:00Z",
    updatedAt: "2024-01-30T14:20:00Z",
    publishedAt: "2024-01-08T11:00:00Z"
  },
  {
    id: "5",
    title: "React Native - Phát triển ứng dụng di động",
    description: "Tạo ứng dụng mobile đa nền tảng với React Native. Từ cơ bản đến nâng cao với navigation, state management và deployment.",
    category: "Mobile",
    level: "intermediate",
    price: 1399000,
    thumbnail: "/courses/react-native.jpg",
    instructor: {
      id: "inst5",
      name: "Hoàng Thị E",
      avatar: "/avatars/instructor5.jpg"
    },
    duration: 2700,
    lessonsCount: 72,
    studentsCount: 445,
    rating: 4.5,
    reviewsCount: 78,
    tags: ["React Native", "Mobile", "iOS", "Android"],
    status: "published",
    createdAt: "2024-01-12T13:00:00Z",
    updatedAt: "2024-01-26T09:30:00Z",
    publishedAt: "2024-01-15T16:00:00Z"
  },
  {
    id: "6",
    title: "DevOps với Docker & Kubernetes",
    description: "Triển khai và quản lý ứng dụng với Docker containers và Kubernetes orchestration. CI/CD pipelines và monitoring.",
    category: "DevOps",
    level: "advanced",
    price: 1599000,
    originalPrice: 2199000,
    thumbnail: "/courses/devops.jpg",
    instructor: {
      id: "inst6",
      name: "Vũ Văn F",
      avatar: "/avatars/instructor6.jpg"
    },
    duration: 3000,
    lessonsCount: 85,
    studentsCount: 312,
    rating: 4.9,
    reviewsCount: 45,
    tags: ["Docker", "Kubernetes", "DevOps", "CI/CD"],
    status: "published",
    createdAt: "2024-01-01T10:00:00Z",
    updatedAt: "2024-01-29T12:15:00Z",
    publishedAt: "2024-01-03T14:00:00Z"
  }
];

const categories = ["Frontend", "Backend", "Programming", "UI/UX", "Mobile", "DevOps"];
const levels = ["beginner", "intermediate", "advanced"];
const sortOptions = [
  { value: "newest", label: "Mới nhất" },
  { value: "popular", label: "Phổ biến" },
  { value: "rating", label: "Đánh giá cao" },
  { value: "price-low", label: "Giá thấp đến cao" },
  { value: "price-high", label: "Giá cao đến thấp" }
];

export default function CoursesPage() {
  const [courses] = useState<Course[]>(mockCourses.filter(course => course.status === "published"));
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [filterLevel, setFilterLevel] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("newest");

  const filteredAndSortedCourses = courses
    .filter(course => {
      const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           course.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           course.instructor.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = filterCategory === "all" || course.category === filterCategory;
      const matchesLevel = filterLevel === "all" || course.level === filterLevel;
      return matchesSearch && matchesCategory && matchesLevel;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "popular":
          return b.studentsCount - a.studentsCount;
        case "rating":
          return b.rating - a.rating;
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "newest":
        default:
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
    });

  const getLevelBadge = (level: string) => {
    const variants = {
      beginner: "secondary",
      intermediate: "default",
      advanced: "destructive"
    } as const;
    const labels = {
      beginner: "Cơ bản",
      intermediate: "Trung cấp",
      advanced: "Nâng cao"
    };
    return (
      <Badge variant={variants[level as keyof typeof variants]}>
        {labels[level as keyof typeof labels]}
      </Badge>
    );
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}h ${mins > 0 ? `${mins}m` : ''}`;
    }
    return `${mins}m`;
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold tracking-tight mb-2">Khóa học</h1>
        <p className="text-xl text-muted-foreground">
          Khám phá {courses.length} khóa học chất lượng cao từ các chuyên gia hàng đầu
        </p>
      </div>

      {/* Filters */}
      <Card className="mb-8">
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Tìm kiếm khóa học, giảng viên..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger>
                <SelectValue placeholder="Danh mục" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả danh mục</SelectItem>
                {categories.map(category => (
                  <SelectItem key={category} value={category}>{category}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterLevel} onValueChange={setFilterLevel}>
              <SelectTrigger>
                <SelectValue placeholder="Cấp độ" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả cấp độ</SelectItem>
                <SelectItem value="beginner">Cơ bản</SelectItem>
                <SelectItem value="intermediate">Trung cấp</SelectItem>
                <SelectItem value="advanced">Nâng cao</SelectItem>
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger>
                <SelectValue placeholder="Sắp xếp" />
              </SelectTrigger>
              <SelectContent>
                {sortOptions.map(option => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Results count */}
      <div className="mb-6">
        <p className="text-muted-foreground">
          Hiển thị {filteredAndSortedCourses.length} khóa học
        </p>
      </div>

      {/* Course Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAndSortedCourses.map((course) => (
          <Card key={course.id} className="group hover:shadow-lg transition-shadow duration-200">
            <div className="aspect-video relative overflow-hidden rounded-t-lg bg-muted">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <Play className="h-12 w-12 text-white" />
              </div>
              <div className="absolute top-3 left-3">
                <Badge>{course.category}</Badge>
              </div>
              <div className="absolute top-3 right-3">
                {getLevelBadge(course.level)}
              </div>
            </div>
            <CardHeader className="pb-3">
              <CardTitle className="line-clamp-2 group-hover:text-primary transition-colors">
                {course.title}
              </CardTitle>
              <CardDescription className="line-clamp-2">
                {course.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Instructor */}
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
                  <span className="text-sm font-medium">
                    {course.instructor.name.charAt(0)}
                  </span>
                </div>
                <span className="text-sm text-muted-foreground">
                  {course.instructor.name}
                </span>
              </div>

              {/* Stats */}
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <BookOpen className="h-4 w-4" />
                  <span>{course.lessonsCount} bài</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span>{formatDuration(course.duration)}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="h-4 w-4" />
                  <span>{course.studentsCount.toLocaleString()}</span>
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{course.rating}</span>
                </div>
                <span className="text-sm text-muted-foreground">
                  ({course.reviewsCount} đánh giá)
                </span>
              </div>

              {/* Price */}
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-primary">
                    {course.price.toLocaleString('vi-VN')}₫
                  </div>
                  {course.originalPrice && (
                    <div className="text-sm text-muted-foreground line-through">
                      {course.originalPrice.toLocaleString('vi-VN')}₫
                    </div>
                  )}
                </div>
                <Link href={`/courses/${course.id}`}>
                  <Button className="w-full">
                    Xem chi tiết
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty state */}
      {filteredAndSortedCourses.length === 0 && (
        <div className="text-center py-12">
          <div className="mx-auto h-24 w-24 rounded-full bg-muted flex items-center justify-center mb-4">
            <Search className="h-12 w-12 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold mb-2">Không tìm thấy khóa học</h3>
          <p className="text-muted-foreground mb-4">
            Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm
          </p>
          <Button 
            variant="outline" 
            onClick={() => {
              setSearchTerm("");
              setFilterCategory("all");
              setFilterLevel("all");
            }}
          >
            Xóa bộ lọc
          </Button>
        </div>
      )}
    </div>
  );
}
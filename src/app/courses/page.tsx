"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Search } from "lucide-react";
import { Course } from "@/modules/course/types";
import { getCourses } from "@/modules/course/courses.api";
import type { GetCoursesQuery } from "@/modules/course/types";
import { CourseFilters, CourseCard } from "@/modules/course/components";

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterPublic, setFilterPublic] = useState<string>("all");
  const [filterCreatedBy, setFilterCreatedBy] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("newest");

  useEffect(() => {
    const loadCourses = async () => {
      try {
        const data = await getCourses();
        setCourses(data);
      } catch (error) {
        console.error('Failed to load courses:', error);
      } finally {
        setLoading(false);
      }
    };

    loadCourses();
  }, []);

  const filteredAndSortedCourses = courses
    .filter(course => {
      const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           course.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           course.headline.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           course.createdBy.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesPublic = filterPublic === "all" ||
                           (filterPublic === "public" && course.isPublic) ||
                           (filterPublic === "private" && !course.isPublic);
      const matchesCreatedBy = filterCreatedBy === "all" || course.createdBy === filterCreatedBy;
      return matchesSearch && matchesPublic && matchesCreatedBy;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "popular":
          return b.enrolledCount - a.enrolledCount;
        case "rating":
          return b.rating - a.rating;
        case "enrolled":
          return b.enrolledCount - a.enrolledCount;
        case "views":
          return b.viewCount - a.viewCount;
        case "newest":
        default:
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
    });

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
        <h1 className="text-4xl font-bold tracking-tight mb-2">Khóa học</h1>
        <p className="text-xl text-muted-foreground">
          Khám phá {courses.length} khóa học chất lượng cao từ các chuyên gia hàng đầu
        </p>
      </div>

      {/* Filters */}
      <Card className="mb-8">
        <CardContent className="pt-6">
          <CourseFilters
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            filterPublic={filterPublic}
            onPublicChange={setFilterPublic}
            filterCreatedBy={filterCreatedBy}
            onCreatedByChange={setFilterCreatedBy}
            sortBy={sortBy}
            onSortChange={setSortBy}
          />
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
          <CourseCard key={course.id} course={course} />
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
              setFilterPublic("all");
              setFilterCreatedBy("all");
            }}
          >
            Xóa bộ lọc
          </Button>
        </div>
      )}
    </div>
  );
}
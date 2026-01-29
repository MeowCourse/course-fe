"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, BookOpen, Clock, Users, Star } from "lucide-react";
import { getCourses, Course as APICourse } from "@/modules/admin/course/course.api";
import { getThumbnailUrl } from "@/lib/thumbnail";
import Image from "next/image";

const gradients = [
  "from-blue-500 to-cyan-500",
  "from-purple-500 to-pink-500",
  "from-orange-500 to-red-500",
  "from-green-500 to-teal-500",
  "from-indigo-500 to-blue-500",
  "from-rose-500 to-orange-500",
];

function getGradient(id: string) {
  const index = id.charCodeAt(0) % gradients.length;
  return gradients[index];
}

export default function MyCoursesPage() {
  const router = useRouter();
  const [courses, setCourses] = useState<APICourse[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchEnrolledCourses = useCallback(async () => {
    try {
      setLoading(true);
      const response = await getCourses({
        mode: 'offset',
        page: 1,
        limit: 100
      });
      
      // Filter only enrolled courses
      const enrolledCourses = response.data.filter(
        course => course.status === "ENROLLED" || course.status === "CERTIFIED"
      );
      setCourses(enrolledCourses);
    } catch (error) {
      console.error("Failed to fetch enrolled courses:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEnrolledCourses();
  }, [fetchEnrolledCourses]);

  const handleViewCourse = (courseId: string) => {
    router.push(`/courses/${courseId}`);
  };

  if (loading) {
    return (
      <div className="space-y-4 max-w-4xl mx-auto px-4 py-6">
        <Skeleton className="h-12 w-full" />
        {[1, 2, 3, 4, 5].map((i) => (
          <Skeleton key={i} className="h-32 w-full" />
        ))}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <main className="mx-auto max-w-4xl space-y-6 px-4 py-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => router.push("/")}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div className="flex-1">
            <h1 className="text-3xl font-bold tracking-tight">Khóa học của tôi</h1>
            <p className="text-muted-foreground">
              {courses.length} khóa học đã đăng ký
            </p>
          </div>
        </div>

        {/* Courses List */}
        {courses.length > 0 ? (
          <div className="space-y-4">
            {courses.map((course) => {
              const totalLessons = course.chapters?.reduce((total, chapter) => 
                total + (chapter.lessonMetadata?.length || 0), 0) || 0;
              
              const totalDuration = course.chapters?.reduce((total, chapter) => 
                total + (chapter.totalDuration || 0), 0) || 0;

              return (
                <Card 
                  key={course.id}
                  className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => handleViewCourse(course.id)}
                >
                  <CardContent className="p-6">
                    <div className="flex gap-6">
                      {/* Thumbnail */}
                      <div className="flex-shrink-0">
                        {course.thumbnailId ? (
                          <div className="relative w-48 h-32 rounded-lg overflow-hidden shadow-md">
                            <Image
                              src={getThumbnailUrl(course.thumbnailId) || ""}
                              alt={course.title}
                              fill
                              className="object-cover"
                            />
                          </div>
                        ) : (
                          <div className={`w-48 h-32 bg-gradient-to-br ${getGradient(course.id)} rounded-lg flex items-center justify-center shadow-md`}>
                            <div className="text-center px-4">
                              <p className="text-white font-bold text-sm line-clamp-3 break-words">
                                {course.title}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Course Info */}
                      <div className="flex-1 flex flex-col justify-between">
                        <div className="space-y-3">
                          <div>
                            <h3 className="font-bold text-xl text-gray-900">{course.title}</h3>
                            <p className="text-sm text-muted-foreground mt-1">{course.headline}</p>
                          </div>
                          <p className="text-sm text-muted-foreground line-clamp-2">{course.description}</p>
                        </div>

                        {/* Stats and Status */}
                        <div className="flex items-center justify-between gap-4 pt-4 border-t">
                          <div className="flex gap-4 text-sm">
                            <div className="flex items-center gap-1">
                              <BookOpen className="h-4 w-4 text-muted-foreground" />
                              <span>{totalLessons} bài</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-4 w-4 text-muted-foreground" />
                              <span>{Math.floor(totalDuration / 60)} phút</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Users className="h-4 w-4 text-muted-foreground" />
                              <span>{course.enrolledCount}</span>
                            </div>
                            {course.rating > 0 && (
                              <div className="flex items-center gap-1">
                                <Star className="h-4 w-4 fill-yellow-400" style={{ color: "#F59E0B" }} />
                                <span>{course.rating.toFixed(1)}</span>
                              </div>
                            )}
                          </div>
                          <Badge 
                            variant={course.status === "CERTIFIED" ? "default" : "secondary"}
                            className="whitespace-nowrap"
                          >
                            {course.status === "ENROLLED" ? "Đang học" : "Đã hoàn thành"}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        ) : (
          <Card>
            <CardContent className="p-12 text-center">
              <BookOpen className="h-16 w-16 mx-auto mb-4 opacity-30" />
              <p className="text-lg text-muted-foreground">Bạn chưa đăng ký khóa học nào</p>
              <Button 
                onClick={() => router.push("/")}
                className="mt-6"
              >
                Khám phá khóa học
              </Button>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}

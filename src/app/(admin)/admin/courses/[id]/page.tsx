"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, BookOpen, Clock, Users, Star, Eye } from "lucide-react";
import { getCourseById, Course as APICourse } from "@/modules/admin/course/course.api";

export default function CourseDetailPage() {
  const params = useParams();
  const router = useRouter();
  const courseId = params.id as string;
  
  const [course, setCourse] = useState<APICourse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCourseDetail();
  }, [courseId]);

  const fetchCourseDetail = async () => {
    try {
      setLoading(true);
      const data = await getCourseById(courseId);
      setCourse(data);
    } catch (error) {
      console.error("Failed to fetch course details:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-64 w-full" />
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  if (!course) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Không tìm thấy khóa học</p>
        <Button onClick={() => router.back()} className="mt-4">
          Quay lại
        </Button>
      </div>
    );
  }

  const totalLessons = course.chapters?.reduce((total, chapter) => 
    total + (chapter.lessonMetadata?.length || 0), 0) || 0;
  
  const totalDuration = course.chapters?.reduce((total, chapter) => 
    total + (chapter.totalDuration || 0), 0) || 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div className="flex-1">
          <h1 className="text-3xl font-bold tracking-tight">{course.title}</h1>
          <p className="text-muted-foreground">{course.headline}</p>
        </div>
        <Badge variant={course.isPublic ? "default" : "secondary"}>
          {course.isPublic ? "Đã xuất bản" : "Nháp"}
        </Badge>
      </div>

      {/* Course Info */}
      <Card>
        <CardHeader>
          <CardTitle>Thông tin khóa học</CardTitle>
          <CardDescription>Chi tiết về khóa học này</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h3 className="font-semibold mb-2">Mô tả</h3>
            <p className="text-muted-foreground">{course.description}</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Bài học</p>
                <p className="font-semibold">{totalLessons}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Thời lượng</p>
                <p className="font-semibold">{Math.floor(totalDuration / 60)} phút</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Học viên</p>
                <p className="font-semibold">{course.enrolledCount}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Star className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Đánh giá</p>
                <p className="font-semibold">{course.rating.toFixed(1)}</p>
              </div>
            </div>
          </div>

          {course.tags && course.tags.length > 0 && (
            <div>
              <h3 className="font-semibold mb-2">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {course.tags.map((tag, index) => (
                  <Badge key={index} variant="outline">{tag}</Badge>
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Lượt xem: </span>
              <span className="font-medium">{course.viewCount}</span>
            </div>
            <div>
              <span className="text-muted-foreground">Lượt thích: </span>
              <span className="font-medium">{course.likeCount}</span>
            </div>
            <div>
              <span className="text-muted-foreground">Bình luận: </span>
              <span className="font-medium">{course.commentCount}</span>
            </div>
            <div>
              <span className="text-muted-foreground">Ngày tạo: </span>
              <span className="font-medium">{new Date(course.createdAt).toLocaleDateString('vi-VN')}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Chapters and Lessons */}
      <Card>
        <CardHeader>
          <CardTitle>Nội dung khóa học</CardTitle>
          <CardDescription>
            {course.chapters?.length || 0} chương • {totalLessons} bài học
          </CardDescription>
        </CardHeader>
        <CardContent>
          {course.chapters && course.chapters.length > 0 ? (
            <div className="space-y-4">
              {course.chapters
                .sort((a, b) => a.order - b.order)
                .map((chapter, chapterIndex) => (
                  <div key={chapterIndex} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg">
                          Chương {chapter.order + 1}: {chapter.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1">
                          {chapter.description}
                        </p>
                      </div>
                      <Badge variant="outline">
                        {chapter.lessonMetadata?.length || 0} bài học
                      </Badge>
                    </div>
                    
                    {chapter.lessonMetadata && chapter.lessonMetadata.length > 0 && (
                      <div className="space-y-2 ml-4">
                        {chapter.lessonMetadata
                          .sort((a, b) => a.order - b.order)
                          .map((lesson, lessonIndex) => (
                            <div 
                              key={lessonIndex} 
                              className="flex items-center gap-3 p-3 rounded-md bg-muted/50 hover:bg-muted transition-colors cursor-pointer"
                              onClick={() => router.push(`/admin/courses/${courseId}/lessons/${lesson.mediaId}`)}
                            >
                              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary text-sm font-medium">
                                {lesson.order + 1}
                              </div>
                              <div className="flex-1">
                                <p className="font-medium">{lesson.title}</p>
                                <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1">
                                  <span className="flex items-center gap-1">
                                    <Clock className="h-3 w-3" />
                                    {Math.floor(lesson.duration / 60)} phút
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <Badge variant="outline" className="text-xs">
                                      {lesson.mediaType || 'Video'}
                                    </Badge>
                                  </span>
                                  {lesson.mediaSource && (
                                    <span className="text-xs">
                                      Nguồn: {lesson.mediaSource}
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>
                          ))}
                      </div>
                    )}
                  </div>
                ))}
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <BookOpen className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p>Chưa có nội dung khóa học</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

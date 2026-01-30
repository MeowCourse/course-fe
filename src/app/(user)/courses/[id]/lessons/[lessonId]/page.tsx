"use client";

import { useState, useEffect, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Clock, Video, ExternalLink } from "lucide-react";
import { getCourseById, getLesson, Course as APICourse, LessonMetadata } from "@/modules/admin/course/course.api";

export default function UserLessonDetailPage() {
  const params = useParams();
  const router = useRouter();
  const courseId = params.id as string;
  const lessonId = params.lessonId as string;
  
  // Parse lessonId in format "chapterOrder-lessonOrder"
  const [chapterOrder, lessonOrder] = lessonId?.split('-').map(Number) || [null, null];
  
  const [course, setCourse] = useState<APICourse | null>(null);
  const [lesson, setLesson] = useState<LessonMetadata | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchLessonDetail = useCallback(async () => {
    try {
      setLoading(true);
      const courseData = await getCourseById(courseId);
      setCourse(courseData);
      
      // If we have valid chapter and lesson orders, call getLesson directly
      if (chapterOrder !== null && lessonOrder !== null) {
        const lessonData = await getLesson(courseId, chapterOrder, lessonOrder);
        setLesson(lessonData);
      }
    } catch (error) {
      console.error("Failed to fetch lesson details:", error);
    } finally {
      setLoading(false);
    }
  }, [courseId, chapterOrder, lessonOrder]);

  useEffect(() => {
    fetchLessonDetail();
  }, [fetchLessonDetail]);

  const getYouTubeEmbedUrl = (url: string) => {
    if (!url) return null;
    
    // Extract video ID from various YouTube URL formats
    let videoId = null;
    
    // Standard watch URL: https://www.youtube.com/watch?v=VIDEO_ID
    const watchMatch = url.match(/[?&]v=([^&]+)/);
    if (watchMatch) {
      videoId = watchMatch[1];
    }
    
    // Short URL: https://youtu.be/VIDEO_ID
    const shortMatch = url.match(/youtu\.be\/([^?]+)/);
    if (shortMatch) {
      videoId = shortMatch[1];
    }
    
    // Embed URL: https://www.youtube.com/embed/VIDEO_ID
    const embedMatch = url.match(/embed\/([^?]+)/);
    if (embedMatch) {
      videoId = embedMatch[1];
    }
    
    return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <main className="mx-auto max-w-6xl space-y-6 px-4 py-6">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-96 w-full" />
          <Skeleton className="h-64 w-full" />
        </main>
      </div>
    );
  }

  if (!lesson || !course) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center py-12">
          <p className="text-muted-foreground">Không tìm thấy bài học</p>
          <Button onClick={() => router.push("/")} className="mt-4">
            Về trang chủ
          </Button>
        </div>
      </div>
    );
  }

  const embedUrl = lesson.youtubeUrl ? getYouTubeEmbedUrl(lesson.youtubeUrl) : null;

  return (
    <div className="min-h-screen bg-background">
      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => router.push(`/courses/${courseId}`)}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div className="flex-1">
            <div className="text-sm text-muted-foreground mb-1">{course.title}</div>
            <h1 className="text-3xl font-bold tracking-tight">{lesson.title}</h1>
          </div>
        </div>

        {/* Video Player */}
        {embedUrl ? (
          <Card>
            <CardContent className="p-0">
              <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                <iframe
                  className="absolute top-0 left-0 w-full h-full rounded-lg"
                  src={embedUrl}
                  title={lesson.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Video className="h-16 w-16 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">Bạn chưa đăng kí khóa học để xem được video này.</p>
              {lesson.youtubeUrl && (
                <a 
                  href={lesson.youtubeUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="mt-4 flex items-center gap-2 text-primary hover:underline"
                >
                  Xem trên YouTube <ExternalLink className="h-4 w-4" />
                </a>
              )}
            </CardContent>
          </Card>
        )}

        {/* Lesson Info */}
        <Card>
          <CardHeader>
            <CardTitle>Thông tin bài học</CardTitle>
            <CardDescription>Chi tiết về bài học này</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Thời lượng</p>
                  <p className="font-semibold">{Math.floor(lesson.duration / 60)} phút {lesson.duration % 60} giây</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Video className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Loại media</p>
                  <p className="font-semibold">{lesson.mediaType || 'Video'}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-sm">
                  Thứ tự: {lesson.order + 1}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Navigation */}
        <Card>
          <CardContent className="flex items-center justify-between p-4">
            <Button 
              variant="outline"
              onClick={() => router.push(`/courses/${courseId}`)}
            >
              Quay về khóa học
            </Button>
            {lesson.youtubeUrl && (
              <Button asChild>
                <a 
                  href={lesson.youtubeUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  Xem trên YouTube <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </Button>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

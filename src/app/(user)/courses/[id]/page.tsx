"use client";

import { useState, useEffect, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowLeft, BookOpen, Clock, Users, Star, Zap, LogIn } from "lucide-react";
import { getCourseById, Course as APICourse } from "@/modules/admin/course/course.api";
import { requestToTest } from "@/modules/user/user.api";
import { enrollCourse } from "@/modules/user/course/course.api";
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

export default function UserCourseDetailPage() {
  const params = useParams();
  const router = useRouter();
  const courseId = params.id as string;
  
  const [course, setCourse] = useState<APICourse | null>(null);
  const [loading, setLoading] = useState(true);
  const [isRequestTestOpen, setIsRequestTestOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isEnrolling, setIsEnrolling] = useState(false);
  const [targetLevel, setTargetLevel] = useState<string>("B2");
  const [note, setNote] = useState<string>("");

  const fetchCourseDetail = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getCourseById(courseId);
      setCourse(data);
    } catch (error) {
      console.error("Failed to fetch course details:", error);
    } finally {
      setLoading(false);
    }
  }, [courseId]);

  useEffect(() => {
    fetchCourseDetail();
  }, [fetchCourseDetail]);

  const handleRequestToTest = async () => {
    try {
      setIsSubmitting(true);
      await requestToTest({
        courseId,
        targetLevel,
        note: note || undefined,
      });
      
      setIsRequestTestOpen(false);
      setTargetLevel("B2");
      setNote("");
      alert("Yêu cầu làm bài kiểm tra đã được gửi thành công!");
    } catch (error: unknown) {
      console.error("Failed to request test:", error);
      const errorMessage = (error as Error).message || "Không thể gửi yêu cầu. Vui lòng thử lại.";
      alert(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEnrollCourse = async () => {
    try {
      setIsEnrolling(true);
      await enrollCourse(courseId);
      alert("Đăng ký khóa học thành công!");
      await fetchCourseDetail();
    } catch (error: unknown) {
      console.error("Failed to enroll course:", error);
      const errorMessage = (error as Error).message || "Không thể đăng ký khóa học. Vui lòng thử lại.";
      alert(errorMessage);
    } finally {
      setIsEnrolling(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6 max-w-6xl mx-auto px-4 py-6">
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
        <Button onClick={() => router.push("/")} className="mt-4">
          Về trang chủ
        </Button>
      </div>
    );
  }

  const totalLessons = course.chapters?.reduce((total, chapter) => 
    total + (chapter.lessonMetadata?.length || 0), 0) || 0;
  
  const totalDuration = course.chapters?.reduce((total, chapter) => 
    total + (chapter.totalDuration || 0), 0) || 0;

  return (
    <div className="min-h-screen bg-background">
      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => router.push("/")}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div className="flex-1">
            <h1 className="text-3xl font-bold tracking-tight">{course.title}</h1>
            <p className="text-muted-foreground">{course.headline}</p>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant={course.isPublic ? "default" : "secondary"}>
              {course.isPublic ? "Công khai" : "Riêng tư"}
            </Badge>
            
            {/* Status Badge */}
            {course.status && (
              <Badge 
                variant={
                  course.status === "CERTIFIED" 
                    ? "default" 
                    : course.status === "REQUESTED" 
                    ? "secondary"
                    : "outline"
                }
              >
                {course.status === "NOT_ENROLLED" && "Chưa tham gia"}
                {course.status === "ENROLLED" && "Đã tham gia"}
                {course.status === "REQUESTED" && "Đang chờ xét duyệt"}
                {course.status === "CERTIFIED" && "Đã hoàn thành"}
              </Badge>
            )}
            
            {/* Enroll/Status Button */}
            {course.status === "NOT_ENROLLED" && (
              <Button 
                onClick={handleEnrollCourse}
                disabled={isEnrolling}
                className="relative overflow-hidden group bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold px-6 py-2 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 gap-2"
              >
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                <LogIn className="h-4 w-4" />
                <span className="relative">{isEnrolling ? "Đang đăng ký..." : "Đăng ký khóa học"}</span>
              </Button>
            )}
            
            {course.status === "REQUESTED" && (
              <Button 
                disabled
                className="relative overflow-hidden group bg-gradient-to-r from-yellow-600 to-orange-600 text-white font-semibold px-6 py-2 shadow-lg gap-2 opacity-75 cursor-not-allowed"
              >
                <Zap className="h-4 w-4" />
                <span className="relative">Đang chờ xét duyệt</span>
              </Button>
            )}
            
            {course.status === "CERTIFIED" && (
              <Button 
                disabled
                className="relative overflow-hidden group bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold px-6 py-2 shadow-lg gap-2 opacity-75 cursor-not-allowed"
              >
                <Star className="h-4 w-4" />
                <span className="relative">Đã hoàn thành</span>
              </Button>
            )}
            
            {/* Request to Test Button - Show for ENROLLED and CERTIFIED */}
            {(course.status === "ENROLLED" || course.status === "CERTIFIED") && (
              <Button 
                onClick={() => setIsRequestTestOpen(true)}
                disabled={course.status === "CERTIFIED"}
                className="relative overflow-hidden group bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold px-6 py-2 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                <Zap className="h-4 w-4 group-hover:animate-pulse" />
                <span className="relative">Request To Test</span>
              </Button>
            )}
          </div>
        </div>

        {/* Course Info */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-8">
              {/* Course Thumbnail */}
              <div className="flex-shrink-0">
                {course.thumbnailId ? (
                  <div className="relative w-48 h-48 rounded-lg overflow-hidden shadow-lg">
                    <Image
                      src={getThumbnailUrl(course.thumbnailId) || ""}
                      alt={course.title}
                      fill
                      className="object-cover"
                      priority
                    />
                  </div>
                ) : (
                  <div className={`w-48 h-48 bg-gradient-to-br ${getGradient(course.id)} rounded-lg flex items-center justify-center shadow-lg`}>
                    <div className="text-center px-4">
                      <h2 className="text-white font-bold text-2xl line-clamp-4 break-words">
                        {course.title}
                      </h2>
                    </div>
                  </div>
                )}
              </div>

              {/* Course Information */}
              <div className="flex-1 space-y-6">
                <div>
                  <h3 className="font-semibold text-lg mb-2">Mô tả</h3>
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

                {/* {course.tags && course.tags.length > 0 && (
                  <div>
                    <h3 className="font-semibold mb-2">Chủ đề</h3>
                    <div className="flex flex-wrap gap-2">
                      {course.tags.map((tag, index) => (
                        <Badge key={index} variant="outline">{tag}</Badge>
                      ))}
                    </div>
                  </div>
                )} */}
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
                                onClick={() => router.push(`/courses/${courseId}/lessons/${chapter.order}-${lesson.order}`)}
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
      </main>

      {/* Request to Test Dialog */}
      <Dialog open={isRequestTestOpen} onOpenChange={setIsRequestTestOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Yêu cầu làm bài kiểm tra</DialogTitle>
            <DialogDescription>
              Gửi yêu cầu để làm bài kiểm tra trình độ cho khóa học này
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="target-level">Trình độ mục tiêu</Label>
              <Select value={targetLevel} onValueChange={setTargetLevel}>
                <SelectTrigger id="target-level">
                  <SelectValue placeholder="Chọn trình độ" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="A1">A1 - Beginner</SelectItem>
                  <SelectItem value="A2">A2 - Elementary</SelectItem>
                  <SelectItem value="B1">B1 - Intermediate</SelectItem>
                  <SelectItem value="B2">B2 - Upper Intermediate</SelectItem>
                  <SelectItem value="C1">C1 - Advanced</SelectItem>
                  <SelectItem value="C2">C2 - Mastery</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="note">Ghi chú (tùy chọn)</Label>
              <Textarea
                id="note"
                placeholder="Ví dụ: Vui lòng sắp xếp thời gian thi vào sáng"
                rows={4}
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsRequestTestOpen(false)}
              disabled={isSubmitting}
            >
              Hủy
            </Button>
            <Button
              type="button"
              onClick={handleRequestToTest}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Đang gửi..." : "Gửi yêu cầu"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

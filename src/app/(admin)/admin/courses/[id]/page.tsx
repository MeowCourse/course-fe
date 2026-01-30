"use client";

import { useState, useEffect, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { ArrowLeft, BookOpen, Clock, Users, Star, Edit2, Trash2, Plus } from "lucide-react";
import { getCourseById, updateSession, deleteSession, createSession, createLesson, updateLesson, deleteLesson, Course as APICourse, Chapter, LessonMetadata } from "@/modules/admin/course/course.api";

// Enums
const MediaType = {
  VIDEO: 'video',
  AUDIO: 'audio',
  DOCUMENT: 'document',
} as const;

const MediaSource = {
  VIDEO_UPLOAD: 'video_upload',
  YOUTUBE_LINK: 'youtube_link',
} as const;

export default function CourseDetailPage() {
  const params = useParams();
  const router = useRouter();
  const courseId = params.id as string;
  
  const [course, setCourse] = useState<APICourse | null>(null);
  const [loading, setLoading] = useState(true);
  const [isEditSessionOpen, setIsEditSessionOpen] = useState(false);
  const [isCreateSessionOpen, setIsCreateSessionOpen] = useState(false);
  const [isDeleteSessionOpen, setIsDeleteSessionOpen] = useState(false);
  const [isCreateLessonOpen, setIsCreateLessonOpen] = useState(false);
  const [isEditLessonOpen, setIsEditLessonOpen] = useState(false);
  const [isDeleteLessonOpen, setIsDeleteLessonOpen] = useState(false);
  const [selectedSession, setSelectedSession] = useState<{ chapter: Chapter } | null>(null);
  const [selectedLesson, setSelectedLesson] = useState<{ chapter: Chapter; lesson: LessonMetadata } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm({
    defaultValues: {
      title: "",
      description: "",
      order: 0,
    }
  });

  const lessonForm = useForm({
    defaultValues: {
      title: "",
      mediaId: "",
      mediaType: "video",
      mediaSource: "youtube_link",
      youtubeUrl: "",
      order: 0,
    }
  });

  // Helper function to get available lesson orders in a chapter
  const getAvailableLessonOrders = (chapter: Chapter): number[] => {
    const existingOrders = chapter.lessonMetadata?.map(lesson => lesson.order) || [];
    return existingOrders;
  };

  // Helper function to get available lesson order numbers (for validation)
  const getValidLessonOrders = (chapter: Chapter, currentLessonOrder?: number): number[] => {
    const existingOrders = chapter.lessonMetadata?.map(lesson => lesson.order) || [];
    // If editing, exclude current lesson's order
    if (currentLessonOrder !== undefined) {
      return existingOrders.filter(order => order !== currentLessonOrder);
    }
    return existingOrders;
  };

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

  const handleEditSession = (chapter: Chapter) => {
    setSelectedSession({ chapter });
    form.reset({
      title: chapter.title,
      description: chapter.description,
      order: chapter.order,
    });
    setIsEditSessionOpen(true);
  };

  const handleDeleteSessionClick = (chapter: Chapter) => {
    setSelectedSession({ chapter });
    setIsDeleteSessionOpen(true);
  };

  const onSubmitSession = async (data: { title: string; description: string; order: number }) => {
    if (!selectedSession) return;
    
    try {
      setIsSubmitting(true);
      await updateSession(courseId, selectedSession.chapter.order, {
        title: data.title,
        description: data.description,
        order: data.order,
      });
      
      // Refresh course data
      await fetchCourseDetail();
      setIsEditSessionOpen(false);
      setSelectedSession(null);
      form.reset();
    } catch (error) {
      console.error("Failed to update session:", error);
      alert("Không thể cập nhật chương. Vui lòng thử lại.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const onConfirmDeleteSession = async () => {
    if (!selectedSession) return;
    
    try {
      setIsSubmitting(true);
      await deleteSession(courseId, selectedSession.chapter.order);
      
      // Refresh course data
      await fetchCourseDetail();
      setIsDeleteSessionOpen(false);
      setSelectedSession(null);
    } catch (error) {
      console.error("Failed to delete session:", error);
      alert("Không thể xóa chương. Vui lòng thử lại.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleOpenCreateSession = () => {
    form.reset({
      title: "",
      description: "",
      order: (course?.chapters?.length || 0),
    });
    setIsCreateSessionOpen(true);
  };

  const onSubmitCreateSession = async (data: { title: string; description: string; order: number }) => {
    try {
      setIsSubmitting(true);
      await createSession(courseId, {
        title: data.title,
        description: data.description,
        order: data.order,
      });
      
      // Refresh course data
      await fetchCourseDetail();
      setIsCreateSessionOpen(false);
      form.reset();
    } catch (error) {
      console.error("Failed to create session:", error);
      alert("Không thể tạo chương. Vui lòng thử lại.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Lesson handlers
  const handleCreateLesson = (chapter: Chapter) => {
    setSelectedLesson({ chapter, lesson: {} as LessonMetadata });
    lessonForm.reset({
      title: "",
      mediaId: "",
      duration: 0,
      mediaType: "video",
      mediaSource: "youtube_link",
      youtubeUrl: "",
      order: chapter.lessonMetadata?.length || 0,
    });
    setIsCreateLessonOpen(true);
  };

  const handleEditLesson = (chapter: Chapter, lesson: LessonMetadata) => {
    setSelectedLesson({ chapter, lesson });
    lessonForm.reset({
      title: lesson.title,
      mediaId: lesson.mediaId,
      duration: lesson.duration,
      mediaType: lesson.mediaType,
      mediaSource: lesson.mediaSource,
      youtubeUrl: lesson.youtubeUrl,
      order: lesson.order,
    });
    setIsEditLessonOpen(true);
  };

  const handleDeleteLesson = (chapter: Chapter, lesson: LessonMetadata) => {
    setSelectedLesson({ chapter, lesson });
    setIsDeleteLessonOpen(true);
  };

  const onSubmitCreateLesson = async (data: { title: string; mediaId: string; mediaType: string; mediaSource: string; youtubeUrl: string; order: number }) => {
    if (!selectedLesson?.chapter) return;
    
    try {
      setIsSubmitting(true);
      await createLesson(courseId, selectedLesson.chapter.order, {
        title: data.title,
        mediaId: data.mediaId,
        mediaType: data.mediaType,
        mediaSource: data.mediaSource,
        youtubeUrl: data.youtubeUrl,
        order: parseInt(data.order.toString()),
      });
      
      // Refresh course data
      await fetchCourseDetail();
      setIsCreateLessonOpen(false);
      setSelectedLesson(null);
      lessonForm.reset();
    } catch (error) {
      console.error("Failed to create lesson:", error);
      alert("Không thể tạo bài học. Vui lòng thử lại.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const onSubmitEditLesson = async (data: { title: string; mediaId: string; mediaType: string; mediaSource: string; youtubeUrl: string; order: number }) => {
    if (!selectedLesson?.chapter || !selectedLesson?.lesson) return;
    
    try {
      setIsSubmitting(true);
      await updateLesson(courseId, selectedLesson.chapter.order, selectedLesson.lesson.order, {
        title: data.title,
        mediaId: data.mediaId,
        mediaType: data.mediaType,
        mediaSource: data.mediaSource,
        youtubeUrl: data.youtubeUrl,
        order: parseInt(data.order.toString()),
      });
      
      // Refresh course data
      await fetchCourseDetail();
      setIsEditLessonOpen(false);
      setSelectedLesson(null);
      lessonForm.reset();
    } catch (error) {
      console.error("Failed to update lesson:", error);
      alert("Không thể cập nhật bài học. Vui lòng thử lại.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const onConfirmDeleteLesson = async () => {
    if (!selectedLesson?.chapter || !selectedLesson?.lesson) return;
    
    try {
      setIsSubmitting(true);
      await deleteLesson(courseId, selectedLesson.chapter.order, selectedLesson.lesson.order);
      
      // Refresh course data
      await fetchCourseDetail();
      setIsDeleteLessonOpen(false);
      setSelectedLesson(null);
    } catch (error) {
      console.error("Failed to delete lesson:", error);
      alert("Không thể xóa bài học. Vui lòng thử lại.");
    } finally {
      setIsSubmitting(false);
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
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Nội dung khóa học</CardTitle>
            <CardDescription>
              {course.chapters?.length || 0} chương • {totalLessons} bài học
            </CardDescription>
          </div>
          <Button onClick={handleOpenCreateSession} size="sm" className="gap-2">
            <Plus className="h-4 w-4" />
            Thêm chương
          </Button>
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
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">
                          {chapter.lessonMetadata?.length || 0} bài học
                        </Badge>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEditSession(chapter)}
                        >
                          <Edit2 className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-red-500 hover:text-red-700 hover:bg-red-50"
                          onClick={() => handleDeleteSessionClick(chapter)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    
                    {chapter.lessonMetadata  && (
                      <div className="space-y-2 ml-4">
                        {chapter.lessonMetadata
                          .sort((a, b) => a.order - b.order)
                          .map((lesson, lessonIndex) => (
                            <div 
                              key={lessonIndex} 
                              className="flex items-center gap-3 p-3 rounded-md bg-muted/50 hover:bg-muted transition-colors"
                            >
                              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary text-sm font-medium cursor-pointer" onClick={() => router.push(`/admin/courses/${courseId}/lessons/${lesson.mediaId}`)}>
                                {lesson.order}
                              </div>
                              <div className="flex-1 cursor-pointer" onClick={() => router.push(`/admin/courses/${courseId}/lessons/${lesson.mediaId}`)}>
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
                              <div className="flex items-center gap-2">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleEditLesson(chapter, lesson);
                                  }}
                                >
                                  <Edit2 className="h-4 w-4" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="text-red-500 hover:text-red-700 hover:bg-red-50"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleDeleteLesson(chapter, lesson);
                                  }}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          ))}
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full mt-2 gap-2"
                          onClick={() => handleCreateLesson(chapter)}
                        >
                          <Plus className="h-4 w-4" />
                          Thêm bài học
                        </Button>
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

      {/* Edit Session Dialog */}
      <Dialog open={isEditSessionOpen} onOpenChange={setIsEditSessionOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Chỉnh sửa chương</DialogTitle>
            <DialogDescription>
              Cập nhật thông tin của chương này
            </DialogDescription>
          </DialogHeader>
          
          <form onSubmit={form.handleSubmit(onSubmitSession)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Tiêu đề</Label>
              <Input
                id="title"
                placeholder="Tiêu đề chương"
                {...form.register("title", { required: "Tiêu đề là bắt buộc" })}
              />
              {form.formState.errors.title && (
                <p className="text-sm text-red-500">{form.formState.errors.title.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Mô tả</Label>
              <Textarea
                id="description"
                placeholder="Mô tả chương"
                rows={4}
                {...form.register("description", { required: "Mô tả là bắt buộc" })}
              />
              {form.formState.errors.description && (
                <p className="text-sm text-red-500">{form.formState.errors.description.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="order">Thứ tự</Label>
              <Input
                id="order"
                type="number"
                min="0"
                placeholder="Thứ tự chương"
                {...form.register("order", { 
                  required: "Thứ tự là bắt buộc",
                  valueAsNumber: true 
                })}
              />
              {form.formState.errors.order && (
                <p className="text-sm text-red-500">{form.formState.errors.order.message}</p>
              )}
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsEditSessionOpen(false)}
                disabled={isSubmitting}
              >
                Hủy
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Đang cập nhật..." : "Cập nhật"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Session Alert Dialog */}
      <AlertDialog open={isDeleteSessionOpen} onOpenChange={setIsDeleteSessionOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Xóa chương</AlertDialogTitle>
            <AlertDialogDescription>
              Bạn có chắc chắn muốn xóa chương &quot;{selectedSession?.chapter.title}&quot; không? 
              Hành động này không thể được hoàn tác.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isSubmitting}>Hủy</AlertDialogCancel>
            <AlertDialogAction
              onClick={onConfirmDeleteSession}
              disabled={isSubmitting}
              className="bg-red-500 hover:bg-red-600"
            >
              {isSubmitting ? "Đang xóa..." : "Xóa"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Create Session Dialog */}
      <Dialog open={isCreateSessionOpen} onOpenChange={setIsCreateSessionOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Tạo chương mới</DialogTitle>
            <DialogDescription>
              Thêm một chương mới vào khóa học
            </DialogDescription>
          </DialogHeader>
          
          <form onSubmit={form.handleSubmit(onSubmitCreateSession)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="create-title">Tiêu đề</Label>
              <Input
                id="create-title"
                placeholder="Tiêu đề chương"
                {...form.register("title", { required: "Tiêu đề là bắt buộc" })}
              />
              {form.formState.errors.title && (
                <p className="text-sm text-red-500">{form.formState.errors.title.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="create-description">Mô tả</Label>
              <Textarea
                id="create-description"
                placeholder="Mô tả chương"
                rows={4}
                {...form.register("description", { required: "Mô tả là bắt buộc" })}
              />
              {form.formState.errors.description && (
                <p className="text-sm text-red-500">{form.formState.errors.description.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="create-order">Thứ tự</Label>
              <Input
                id="create-order"
                type="number"
                min="0"
                placeholder="Thứ tự chương"
                {...form.register("order", { 
                  required: "Thứ tự là bắt buộc",
                  valueAsNumber: true 
                })}
              />
              {form.formState.errors.order && (
                <p className="text-sm text-red-500">{form.formState.errors.order.message}</p>
              )}
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsCreateSessionOpen(false)}
                disabled={isSubmitting}
              >
                Hủy
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Đang tạo..." : "Tạo chương"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Create Lesson Dialog */}
      <Dialog open={isCreateLessonOpen} onOpenChange={setIsCreateLessonOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Tạo bài học mới</DialogTitle>
            <DialogDescription>
              Thêm một bài học mới vào chương
            </DialogDescription>
          </DialogHeader>
          
          <form onSubmit={lessonForm.handleSubmit(onSubmitCreateLesson)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="lesson-title">Tiêu đề</Label>
              <Input
                id="lesson-title"
                placeholder="Tiêu đề bài học"
                {...lessonForm.register("title", { required: "Tiêu đề là bắt buộc" })}
              />
              {lessonForm.formState.errors.title && (
                <p className="text-sm text-red-500">{lessonForm.formState.errors.title.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="lesson-mediaType">Loại media</Label>
              <Select
                defaultValue={lessonForm.getValues("mediaType") || MediaType.VIDEO}
                onValueChange={(value) => lessonForm.setValue("mediaType", value)}
              >
                <SelectTrigger id="lesson-mediaType">
                  <SelectValue placeholder="Chọn loại media" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={MediaType.VIDEO}>Video</SelectItem>
                  <SelectItem value={MediaType.AUDIO}>Audio</SelectItem>
                  <SelectItem value={MediaType.DOCUMENT}>Tài liệu</SelectItem>
                </SelectContent>
              </Select>
              {lessonForm.formState.errors.mediaType && (
                <p className="text-sm text-red-500">{lessonForm.formState.errors.mediaType.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="lesson-mediaSource">Nguồn media</Label>
              <Select
                defaultValue={lessonForm.getValues("mediaSource") || MediaSource.YOUTUBE_LINK}
                onValueChange={(value) => lessonForm.setValue("mediaSource", value)}
              >
                <SelectTrigger id="lesson-mediaSource">
                  <SelectValue placeholder="Chọn nguồn media" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={MediaSource.YOUTUBE_LINK}>YouTube Link</SelectItem>
                  <SelectItem value={MediaSource.VIDEO_UPLOAD}>Upload Video</SelectItem>
                </SelectContent>
              </Select>
              {lessonForm.formState.errors.mediaSource && (
                <p className="text-sm text-red-500">{lessonForm.formState.errors.mediaSource.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="lesson-mediaId">Media ID</Label>
              <Input
                id="lesson-mediaId"
                placeholder="ID media (YouTube video ID hoặc file upload ID)"
                {...lessonForm.register("mediaId", { required: "Media ID là bắt buộc" })}
              />
              {lessonForm.formState.errors.mediaId && (
                <p className="text-sm text-red-500">{lessonForm.formState.errors.mediaId.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="lesson-youtubeUrl">YouTube URL (tuỳ chọn)</Label>
              <Input
                id="lesson-youtubeUrl"
                placeholder="https://www.youtube.com/watch?v=..."
                {...lessonForm.register("youtubeUrl")}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="lesson-order">Thứ tự</Label>
              <Input
                id="lesson-order"
                type="number"
                min="1"
                placeholder="Thứ tự bài học"
                {...lessonForm.register("order", { 
                  required: "Thứ tự là bắt buộc",
                  valueAsNumber: true,
                  validate: (value) => {
                    if (!selectedLesson?.chapter) return true;
                    const usedOrders = getAvailableLessonOrders(selectedLesson.chapter);
                    if (usedOrders.includes(value)) {
                      return `Thứ tự ${value} đã tồn tại. Các thứ tự đã sử dụng: ${usedOrders.join(", ")}`;
                    }
                    return true;
                  }
                })}
              />
              {lessonForm.formState.errors.order && (
                <p className="text-sm text-red-500">{lessonForm.formState.errors.order.message}</p>
              )}
              {selectedLesson?.chapter && (
                <p className="text-xs text-muted-foreground">
                  Thứ tự đã sử dụng: {getAvailableLessonOrders(selectedLesson.chapter).length > 0 ? getAvailableLessonOrders(selectedLesson.chapter).join(", ") : "Không có"}
                </p>
              )}
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsCreateLessonOpen(false)}
                disabled={isSubmitting}
              >
                Hủy
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Đang tạo..." : "Tạo bài học"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Edit Lesson Dialog */}
      <Dialog open={isEditLessonOpen} onOpenChange={setIsEditLessonOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Chỉnh sửa bài học</DialogTitle>
            <DialogDescription>
              Cập nhật thông tin bài học
            </DialogDescription>
          </DialogHeader>
          
          <form onSubmit={lessonForm.handleSubmit(onSubmitEditLesson)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="edit-lesson-title">Tiêu đề</Label>
              <Input
                id="edit-lesson-title"
                placeholder="Tiêu đề bài học"
                {...lessonForm.register("title", { required: "Tiêu đề là bắt buộc" })}
              />
              {lessonForm.formState.errors.title && (
                <p className="text-sm text-red-500">{lessonForm.formState.errors.title.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-lesson-mediaType">Loại media</Label>
              <Select
                defaultValue={lessonForm.getValues("mediaType") || MediaType.VIDEO}
                onValueChange={(value) => lessonForm.setValue("mediaType", value)}
              >
                <SelectTrigger id="edit-lesson-mediaType">
                  <SelectValue placeholder="Chọn loại media" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={MediaType.VIDEO}>Video</SelectItem>
                  <SelectItem value={MediaType.AUDIO}>Audio</SelectItem>
                  <SelectItem value={MediaType.DOCUMENT}>Tài liệu</SelectItem>
                </SelectContent>
              </Select>
              {lessonForm.formState.errors.mediaType && (
                <p className="text-sm text-red-500">{lessonForm.formState.errors.mediaType.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-lesson-mediaSource">Nguồn media</Label>
              <Select
                defaultValue={lessonForm.getValues("mediaSource") || MediaSource.YOUTUBE_LINK}
                onValueChange={(value) => lessonForm.setValue("mediaSource", value)}
              >
                <SelectTrigger id="edit-lesson-mediaSource">
                  <SelectValue placeholder="Chọn nguồn media" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={MediaSource.YOUTUBE_LINK}>YouTube Link</SelectItem>
                  <SelectItem value={MediaSource.VIDEO_UPLOAD}>Upload Video</SelectItem>
                </SelectContent>
              </Select>
              {lessonForm.formState.errors.mediaSource && (
                <p className="text-sm text-red-500">{lessonForm.formState.errors.mediaSource.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-lesson-mediaId">Media ID</Label>
              <Input
                id="edit-lesson-mediaId"
                placeholder="ID media (YouTube video ID hoặc file upload ID)"
                {...lessonForm.register("mediaId", { required: "Media ID là bắt buộc" })}
              />
              {lessonForm.formState.errors.mediaId && (
                <p className="text-sm text-red-500">{lessonForm.formState.errors.mediaId.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-lesson-youtubeUrl">YouTube URL (tuỳ chọn)</Label>
              <Input
                id="edit-lesson-youtubeUrl"
                placeholder="https://www.youtube.com/watch?v=..."
                {...lessonForm.register("youtubeUrl")}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-lesson-order">Thứ tự</Label>
              <Input
                id="edit-lesson-order"
                type="number"
                min="1"
                placeholder="Thứ tự bài học"
                {...lessonForm.register("order", { 
                  required: "Thứ tự là bắt buộc",
                  valueAsNumber: true,
                  validate: (value) => {
                    if (!selectedLesson?.chapter || !selectedLesson?.lesson) return true;
                    const usedOrders = getValidLessonOrders(selectedLesson.chapter, selectedLesson.lesson.order);
                    if (usedOrders.includes(value)) {
                      return `Thứ tự ${value} đã tồn tại. Các thứ tự đã sử dụng (khác): ${usedOrders.join(", ")}`;
                    }
                    return true;
                  }
                })}
              />
              {lessonForm.formState.errors.order && (
                <p className="text-sm text-red-500">{lessonForm.formState.errors.order.message}</p>
              )}
              {selectedLesson?.chapter && (
                <p className="text-xs text-muted-foreground">
                  Thứ tự hiện tại: {selectedLesson.lesson?.order}, Các thứ tự khác đã sử dụng: {getValidLessonOrders(selectedLesson.chapter, selectedLesson.lesson?.order).length > 0 ? getValidLessonOrders(selectedLesson.chapter, selectedLesson.lesson?.order).join(", ") : "Không có"}
                </p>
              )}
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsEditLessonOpen(false)}
                disabled={isSubmitting}
              >
                Hủy
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Đang cập nhật..." : "Cập nhật"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Lesson Alert Dialog */}
      <AlertDialog open={isDeleteLessonOpen} onOpenChange={setIsDeleteLessonOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Xóa bài học</AlertDialogTitle>
            <AlertDialogDescription>
              Bạn có chắc chắn muốn xóa bài học &quot;{selectedLesson?.lesson.title}&quot; không? 
              Hành động này không thể được hoàn tác.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isSubmitting}>Hủy</AlertDialogCancel>
            <AlertDialogAction
              onClick={onConfirmDeleteLesson}
              disabled={isSubmitting}
              className="bg-red-500 hover:bg-red-600"
            >
              {isSubmitting ? "Đang xóa..." : "Xóa"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

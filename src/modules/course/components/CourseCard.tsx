import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Star,
  Clock,
  Users,
  Play,
  BookOpen,
  Eye,
  Heart,
  MessageCircle,
  Trash2,
} from "lucide-react";
import { Course } from "../types";
import Link from "next/link";
import { useImageLoader } from "@/hooks/useImageLoader";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { deleteCourse } from "@/modules/admin/course";
import type { AppDispatch } from "@/store";
import { isAdmin } from "@/lib/auth-utils";
import { ConfirmDeleteCourseDialog } from "../../admin/course/components/ConfirmDeleteCourseDialog";
import { formatDuration } from "@/lib/time";
import { fetchCourseById } from "../course.thunks";
import { useRouter } from "next/navigation";
import { getThumbnailUrl } from "@/lib/thumbnail";

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  const chapters = course.chapters ?? [];
  const totalDuration = chapters.reduce(
    (total, chapter) => total + (chapter.totalDuration ?? 0),
    0
  );
  const totalLessons = chapters.reduce(
    (total, chapter) => total + (chapter.mediaIds?.length ?? 0),
    0
  );

  const createdByInitial = course.createdBy
    ? String(course.createdBy).charAt(0).toUpperCase()
    : "?";
  const tags = course.tags ?? [];
  const membersId = course.membersId ?? [];

  const thumbnailIds = course.thumbnailId ? [course.thumbnailId] : [];
  const imageUrls = useImageLoader(thumbnailIds);
  const imageUrl = course.thumbnailId
    ? imageUrls[course.thumbnailId]
    : getThumbnailUrl(course.thumbnailId);

  const dispatch = useDispatch<AppDispatch>();
  const [isDeleting, setIsDeleting] = useState(false);
  const userIsAdmin = isAdmin();
  const router = useRouter();

  const handleCardClick = () => {
    dispatch(fetchCourseById(course.id));
    router.push(`/courses/${course.id}`);
  };

  const handleDeleteConfirmed = async (courseId: string) => {
    if (!courseId) return;
    try {
      setIsDeleting(true);
      await dispatch(deleteCourse(courseId)).unwrap();
    } catch (err) {
      console.error(err);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Card className="group hover:shadow-lg transition-shadow duration-200 cursor-pointer" onClick={handleCardClick}>
      <div className="aspect-video relative overflow-hidden rounded-t-lg bg-muted">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={course.title || "Course thumbnail"}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
            <Play className="h-12 w-12 text-white" />
          </div>
        )}

        <div className="absolute top-3 left-3">
          <Badge variant={course.isPublic ? "default" : "secondary"}>
            {course.isPublic ? "Công khai" : "Riêng tư"}
          </Badge>
        </div>
        <div className="absolute top-3 right-3">
          <Badge variant="outline">{chapters.length} chương</Badge>
        </div>
      </div>
      <CardHeader className="pb-3">
        <CardTitle className="line-clamp-2 group-hover:text-primary transition-colors">
          {course.title}
        </CardTitle>
        <CardDescription className="line-clamp-2">{course.headline}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
            <span className="text-sm font-medium">{createdByInitial}</span>
          </div>
          <span className="text-sm text-muted-foreground">{course.createdBy ?? "Unknown"}</span>
        </div>

        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <BookOpen className="h-4 w-4" />
            <span>{totalLessons} bài</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{formatDuration(totalDuration)}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="h-4 w-4" />
            <span>{(course.enrolledCount ?? 0).toLocaleString()}</span>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Eye className="h-4 w-4" />
            <span>{(course.viewCount ?? 0).toLocaleString()}</span>
          </div>
          <div className="flex items-center gap-1">
            <Heart className="h-4 w-4" />
            <span>{(course.likeCount ?? 0).toLocaleString()}</span>
          </div>
          <div className="flex items-center gap-1">
            <MessageCircle className="h-4 w-4" />
            <span>{(course.commentCount ?? 0).toLocaleString()}</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span className="font-medium">{course.rating ?? 0}</span>
          </div>
          <span className="text-sm text-muted-foreground">({membersId.length} thành viên)</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            {tags.slice(0, 2).join(", ")}
            {tags.length > 2 && "..."}
          </div>

          <div className="flex items-center justify-end gap-2 w-full">
            {userIsAdmin ? (
              <>
                <ConfirmDeleteCourseDialog
                  courseId={course.id}
                  courseTitle={course.title}
                  onConfirm={handleDeleteConfirmed}
                  isDeleting={isDeleting}
                  trigger={
                    <Button className="w-auto" variant="destructive" disabled={isDeleting} onClick={(e) => e.stopPropagation()}>
                      <Trash2 className="mr-2" />
                      {isDeleting ? "Đang xóa..." : "Xóa"}
                    </Button>
                  }
                />

                <Link href={`/courses/${course.id}`} onClick={(e) => e.stopPropagation()}>
                  <Button className="w-auto" variant="default">
                    Xem chi tiết
                  </Button>
                </Link>
              </>
            ) : (
              <Link href={`/courses/${course.id}`} className="ml-auto" onClick={(e) => e.stopPropagation()}>
                <Button className="w-auto" variant="default">
                  Xem chi tiết
                </Button>
              </Link>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
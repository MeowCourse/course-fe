import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Star, Clock, Users, Play, BookOpen, Eye, Heart, MessageCircle } from "lucide-react";
import { Course } from "../types";
import Link from "next/link";

interface CourseCardProps {
  course: Course;
}

const formatDuration = (minutes: number) => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours > 0) {
    return `${hours}h ${mins > 0 ? `${mins}m` : ''}`;
  }
  return `${mins}m`;
};

export function CourseCard({ course }: CourseCardProps) {
  const totalDuration = course.chapters.reduce((total, chapter) => total + chapter.totalDuration, 0);
  const totalLessons = course.chapters.reduce((total, chapter) => total + chapter.mediaIds.length, 0);

  return (
    <Card className="group hover:shadow-lg transition-shadow duration-200">
      <div className="aspect-video relative overflow-hidden rounded-t-lg bg-muted">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
          <Play className="h-12 w-12 text-white" />
        </div>
        <div className="absolute top-3 left-3">
          <Badge variant={course.isPublic ? "default" : "secondary"}>
            {course.isPublic ? "Công khai" : "Riêng tư"}
          </Badge>
        </div>
        <div className="absolute top-3 right-3">
          <Badge variant="outline">
            {course.chapters.length} chương
          </Badge>
        </div>
      </div>
      <CardHeader className="pb-3">
        <CardTitle className="line-clamp-2 group-hover:text-primary transition-colors">
          {course.title}
        </CardTitle>
        <CardDescription className="line-clamp-2">
          {course.headline}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Creator */}
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
            <span className="text-sm font-medium">
              {course.createdBy.charAt(0).toUpperCase()}
            </span>
          </div>
          <span className="text-sm text-muted-foreground">
            {course.createdBy}
          </span>
        </div>

        {/* Stats */}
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
            <span>{course.enrolledCount.toLocaleString()}</span>
          </div>
        </div>

        {/* Engagement Stats */}
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Eye className="h-4 w-4" />
            <span>{course.viewCount.toLocaleString()}</span>
          </div>
          <div className="flex items-center gap-1">
            <Heart className="h-4 w-4" />
            <span>{course.likeCount.toLocaleString()}</span>
          </div>
          <div className="flex items-center gap-1">
            <MessageCircle className="h-4 w-4" />
            <span>{course.commentCount.toLocaleString()}</span>
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span className="font-medium">{course.rating}</span>
          </div>
          <span className="text-sm text-muted-foreground">
            ({course.membersId.length} thành viên)
          </span>
        </div>

        {/* Action */}
        <div className="flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            {course.tags.slice(0, 2).join(", ")}
            {course.tags.length > 2 && "..."}
          </div>
          <Link href={`/courses/${course.id}`}>
            <Button className="w-full">
              Xem chi tiết
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
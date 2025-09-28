import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Star, Clock, Users, Play, BookOpen } from "lucide-react";
import { Course } from "@/lib/types";
import Link from "next/link";

interface CourseCardProps {
  course: Course;
}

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

export function CourseCard({ course }: CourseCardProps) {
  return (
    <Card className="group hover:shadow-lg transition-shadow duration-200">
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
  );
}
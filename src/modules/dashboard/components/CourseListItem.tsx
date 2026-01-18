"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Clock, Users, Star } from "lucide-react";
import { Course as APICourse } from "@/modules/admin/course/course.api";

interface CourseListItemProps {
  course: APICourse;
  onClick: (courseId: string) => void;
}

export function CourseListItem({ course, onClick }: CourseListItemProps) {
  const totalLessons = course.chapters?.reduce((total, chapter) => 
    total + (chapter.lessonMetadata?.length || 0), 0) || 0;
  
  const totalDuration = course.chapters?.reduce((total, chapter) => 
    total + (chapter.totalDuration || 0), 0) || 0;

  // Generate gradient based on course ID (for consistent colors)
  const getGradient = (id: string) => {
    const gradients = [
      "from-blue-500 to-cyan-500",
      "from-purple-500 to-pink-500",
      "from-orange-500 to-red-500",
      "from-green-500 to-teal-500",
      "from-indigo-500 to-blue-500",
      "from-rose-500 to-orange-500",
    ];
    const index = id.charCodeAt(0) % gradients.length;
    return gradients[index];
  };

  return (
    <Card 
      className="cursor-pointer hover:shadow-md transition-shadow"
      onClick={() => onClick(course.id)}
    >
      <CardContent className="p-4">
        <div className="flex gap-4">
          {/* Thumbnail with Gradient */}
          <div className="flex-shrink-0">
            <div className={`w-24 h-24 bg-gradient-to-br ${getGradient(course.id)} rounded-lg flex items-center justify-center overflow-hidden`}>
              <div className="text-center px-2">
                <p className="text-white font-semibold text-xs line-clamp-3 break-words">
                  {course.title}
                </p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-base line-clamp-1 hover:text-primary">
                  {course.title}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                  {course.description}
                </p>
              </div>
              <Badge variant={course.isPublic ? "default" : "secondary"}>
                {course.isPublic ? "Công khai" : "Riêng tư"}
              </Badge>
            </div>

            {/* Tags */}
            {course.tags && course.tags.length > 0 && (
              <div className="flex flex-wrap gap-1 mb-2">
                {course.tags.slice(0, 3).map((tag, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            )}

            {/* Stats */}
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <BookOpen className="h-3 w-3" />
                {totalLessons} bài học
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {Math.floor(totalDuration / 60)} phút
              </span>
              <span className="flex items-center gap-1">
                <Users className="h-3 w-3" />
                {course.enrolledCount} học viên
              </span>
              <span className="flex items-center gap-1">
                <Star className="h-3 w-3" />
                {course.rating.toFixed(1)}
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

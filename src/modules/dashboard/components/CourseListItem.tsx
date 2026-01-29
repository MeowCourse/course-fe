"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Clock, Users, Star } from "lucide-react";
import { Course as APICourse } from "@/modules/admin/course/course.api";
import { getThumbnailUrl } from "@/lib/thumbnail";
import Image from "next/image";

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
      className="cursor-pointer hover:shadow-lg transition-all duration-200 border-0 shadow-md rounded-2xl hover:border-blue-400 bg-white"
      onClick={() => onClick(course.id)}
      style={{ 
        borderColor: "#E5E7EB"
      }}
    >
      <CardContent className="p-5">
        <div className="flex gap-4">
          {/* Thumbnail with Image or Gradient */}
          <div className="flex-shrink-0">
            {course.thumbnailId ? (
              <div className="relative w-28 h-28 rounded-xl overflow-hidden shadow-md">
                <Image
                  src={getThumbnailUrl(course.thumbnailId) || ""}
                  alt={course.title}
                  fill
                  className="object-cover"
                />
              </div>
            ) : (
              <div className={`w-28 h-28 bg-gradient-to-br ${getGradient(course.id)} rounded-xl flex items-center justify-center overflow-hidden shadow-md`}>
                <div className="text-center px-2">
                  <p className="text-white font-semibold text-xs line-clamp-3 break-words">
                    {course.title}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-base line-clamp-1 text-gray-900 hover:text-blue-600 transition-colors" style={{ color: "#1F2937" }}>
                  {course.title}
                </h3>
                <p className="text-sm text-gray-600 line-clamp-2 mt-1">
                  {course.description}
                </p>
              </div>
              <Badge 
                variant={course.isPublic ? "default" : "secondary"}
                className="whitespace-nowrap"
                style={{ 
                  backgroundColor: course.isPublic ? "#2D9CDB" : "#E5E7EB",
                  color: course.isPublic ? "#FFFFFF" : "#6B7280"
                }}
              >
                {course.isPublic ? "Công khai" : "Riêng tư"}
              </Badge>
            </div>

            {/* Tags */}
            {course.tags && course.tags.length > 0 && (
              <div className="flex flex-wrap gap-1 mb-3">
                {course.tags.slice(0, 3).map((tag, index) => (
                  <Badge 
                    key={index} 
                    variant="outline" 
                    className="text-xs border-gray-300 text-gray-700 hover:border-blue-400"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            )}

            {/* Stats */}
            <div className="flex items-center gap-4 text-xs text-gray-600">
              <span className="flex items-center gap-1 hover:text-blue-600 transition-colors">
                <BookOpen className="h-3 w-3" style={{ color: "#2D9CDB" }} />
                {totalLessons} bài học
              </span>
              <span className="flex items-center gap-1 hover:text-blue-600 transition-colors">
                <Clock className="h-3 w-3" style={{ color: "#F57C21" }} />
                {Math.floor(totalDuration / 60)} phút
              </span>
              <span className="flex items-center gap-1 hover:text-blue-600 transition-colors">
                <Users className="h-3 w-3" style={{ color: "#2D9CDB" }} />
                {course.enrolledCount} học viên
              </span>
              <span className="flex items-center gap-1 hover:text-blue-600 transition-colors">
                <Star className="h-3 w-3" style={{ color: "#F57C21" }} />
                {course.rating.toFixed(1)}
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

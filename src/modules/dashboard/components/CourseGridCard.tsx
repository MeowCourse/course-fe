"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Clock, Users, Star } from "lucide-react";
import { Course as APICourse } from "@/modules/admin/course/course.api";
import { getThumbnailUrl } from "@/lib/thumbnail";
import Image from "next/image";

interface CourseGridCardProps {
  course: APICourse;
  onClick: (courseId: string) => void;
}

export function CourseGridCard({ course, onClick }: CourseGridCardProps) {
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
      className="cursor-pointer hover:shadow-lg transition-all duration-300 border border-gray-100 shadow-sm rounded-2xl hover:border-blue-300 hover:bg-blue-50 bg-gray-50 overflow-hidden group h-full flex flex-col p-0"
      onClick={() => onClick(course.id)}
      style={{ 
        borderColor: "#E5E7EB"
      }}
    >
      {/* Thumbnail - 16:9 aspect ratio */}
      <div className="relative w-full aspect-video overflow-hidden bg-gray-200 rounded-t-2xl">
        {course.thumbnailId ? (
          <Image
            src={getThumbnailUrl(course.thumbnailId) || ""}
            alt={course.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className={`w-full h-full bg-gradient-to-br ${getGradient(course.id)} flex items-center justify-center`}>
            <div className="text-center px-4">
              <p className="text-white font-semibold text-sm line-clamp-3 break-words">
                {course.title}
              </p>
            </div>
          </div>
        )}
        
        {/* Public/Private Badge */}
        <div className="absolute top-3 right-3">
          <Badge 
            variant={course.isPublic ? "default" : "secondary"}
            style={{ 
              backgroundColor: course.isPublic ? "#2D9CDB" : "#E5E7EB",
              color: course.isPublic ? "#FFFFFF" : "#6B7280"
            }}
          >
            {course.isPublic ? "Công khai" : "Riêng tư"}
          </Badge>
        </div>
      </div>

      {/* Content */}
      <CardContent className="p-4 flex-1 flex flex-col gap-3">
        {/* Title */}
        <div>
          <h3 className="font-bold text-base line-clamp-2 text-gray-900 hover:text-blue-600 transition-colors group-hover:text-blue-600" style={{ color: "#1F2937" }}>
            {course.title}
          </h3>
        </div>

        {/* Description */}
        <p className="text-sm text-gray-600 line-clamp-2 flex-grow">
          {course.description}
        </p>

        {/* Tags */}
        {course.tags && course.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {course.tags.slice(0, 2).map((tag, index) => (
              <Badge 
                key={index} 
                variant="outline" 
                className="text-xs border-gray-300 text-gray-700"
              >
                {tag}
              </Badge>
            ))}
          </div>
        )}

        {/* Stats */}
        <div className="pt-2 border-t border-gray-200 space-y-2">
          <div className="flex items-center gap-2 text-xs text-gray-600">
            <BookOpen className="h-3.5 w-3.5" style={{ color: "#2D9CDB" }} />
            <span>{totalLessons} bài học</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-600">
            <Clock className="h-3.5 w-3.5" style={{ color: "#F57C21" }} />
            <span>{Math.floor(totalDuration / 60)} phút</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-600">
            <Users className="h-3.5 w-3.5" style={{ color: "#2D9CDB" }} />
            <span>{course.enrolledCount} học viên</span>
          </div>
          {course.rating > 0 && (
            <div className="flex items-center gap-2 text-xs text-gray-600">
              <Star className="h-3.5 w-3.5 fill-yellow-400" style={{ color: "#F59E0B" }} />
              <span>{course.rating.toFixed(1)} / 5</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

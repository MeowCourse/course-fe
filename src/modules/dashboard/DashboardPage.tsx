"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { BookOpen, LineChart, PlayCircle, Users } from "lucide-react";

import { StatCard } from "@/modules/dashboard/components/StatCard";
import { CourseListItem } from "@/modules/dashboard/components/CourseListItem";
import { QuickLinks } from "@/modules/dashboard/components/QuickLinks";
import { type Course, type Stat } from "@/modules/dashboard/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { getCourses, Course as APICourse } from "@/modules/admin/course/course.api";

const stats: Stat[] = [
  {
    id: "enrolled",
    label: "Khóa học đã ghi danh",
    value: 0,
    delta: { value: 0 },
    icon: <Users className="size-4 text-muted-foreground" />,
  },
  {
    id: "in-progress",
    label: "Đang học",
    value: 0,
    delta: { value: 0 },
    icon: <PlayCircle className="size-4 text-muted-foreground" />,
  },
  {
    id: "completed",
    label: "Hoàn thành",
    value: 0,
    delta: { value: 0 },
    icon: <BookOpen className="size-4 text-muted-foreground" />,
  },
  {
    id: "weekly",
    label: "Giờ học tuần này",
    value: 0,
    delta: { value: 0 },
    icon: <LineChart className="size-4 text-muted-foreground" />,
  },
];

const courses: Course[] = [
  {
    id: "1",
    title: "Next.js 15 & React 19 từ A-Z",
    category: "Frontend",
    progress: 42,
    lessons: 68,
    updatedAt: new Date().toISOString(),
  },
  {
    id: "2",
    title: "TypeScript nâng cao trong dự án thực tế",
    category: "Programming",
    progress: 75,
    lessons: 40,
    updatedAt: new Date().toISOString(),
  },
  {
    id: "3",
    title: "Thiết kế UI hiện đại với Tailwind CSS v4",
    category: "UI/UX",
    progress: 18,
    lessons: 24,
    updatedAt: new Date().toISOString(),
  },
];

export default function DashboardPage() {
  const router = useRouter();
  const [courses, setCourses] = useState<APICourse[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchCourses = useCallback(async () => {
    try {
      setLoading(true);
      const response = await getCourses({
        mode: 'offset',
        page: 1,
        limit: 20
      });
      
      // Only show public courses for user dashboard
      const publicCourses = response.data.filter(course => course.isPublic);
      setCourses(publicCourses);
    } catch (error) {
      console.error("Failed to fetch courses:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  const handleViewCourse = (courseId: string) => {
    router.push(`/courses/${courseId}`);
  };

  return (
    <div className="min-h-screen bg-white overflow-hidden relative">
      <style>{`
        @keyframes float1 {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-20px) translateX(10px); }
        }
        @keyframes float2 {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-30px) translateX(-15px); }
        }
        @keyframes float3 {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-25px) translateX(20px); }
        }
        @keyframes pulse-blob {
          0%, 100% { transform: scale(1); opacity: 0.3; }
          50% { transform: scale(1.1); opacity: 0.15; }
        }
        .animated-blob-1 {
          animation: float1 6s ease-in-out infinite;
        }
        .animated-blob-2 {
          animation: float2 8s ease-in-out infinite;
        }
        .animated-blob-3 {
          animation: float3 7s ease-in-out infinite;
        }
        .pulse-blob {
          animation: pulse-blob 4s ease-in-out infinite;
        }
      `}</style>

      {/* Animated Background Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Blue Blob 1 */}
        <div 
          className="absolute animated-blob-1 rounded-full opacity-30"
          style={{
            width: "400px",
            height: "400px",
            background: "radial-gradient(circle, #2D9CDB 0%, transparent 70%)",
            top: "-100px",
            left: "-100px",
          }}
        />
        
        {/* Orange Blob 2 */}
        <div 
          className="absolute animated-blob-2 rounded-full opacity-25"
          style={{
            width: "350px",
            height: "350px",
            background: "radial-gradient(circle, #F57C21 0%, transparent 70%)",
            bottom: "-50px",
            right: "-100px",
          }}
        />
        
        {/* Blue Blob 3 */}
        <div 
          className="absolute animated-blob-3 rounded-full opacity-20"
          style={{
            width: "300px",
            height: "300px",
            background: "radial-gradient(circle, #2D9CDB 0%, transparent 70%)",
            top: "50%",
            right: "-80px",
          }}
        />

        {/* Pulsing Accent Blobs */}
        <div 
          className="absolute pulse-blob rounded-full"
          style={{
            width: "200px",
            height: "200px",
            background: "radial-gradient(circle, #F57C21 0%, transparent 70%)",
            top: "20%",
            left: "10%",
          }}
        />
      </div>

      <main className="mx-auto max-w-6xl space-y-8 px-4 py-6 relative z-10">
        <section className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-gray-900">Bảng điều khiển</h1>
            <p className="text-base text-gray-600 mt-2">Tổng quan hoạt động học tập của bạn</p>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <StatCard key={s.id} {...s} />
          ))}
        </section>

        <section className="grid gap-4 lg:grid-cols-3">
          <div className="grid gap-4 lg:col-span-2">
            <Card className="border-0 shadow-lg rounded-2xl bg-white/95 backdrop-blur-sm">
              <CardHeader className="border-b border-gray-200 pb-4">
                <CardTitle className="text-lg font-semibold text-gray-900">Khóa học có sẵn</CardTitle>
              </CardHeader>
              <CardContent className="pt-4">
                {loading ? (
                  <div className="space-y-3">
                    {[1, 2, 3].map((i) => (
                      <Skeleton key={i} className="h-28 w-full rounded-xl" />
                    ))}
                  </div>
                ) : courses.length > 0 ? (
                  <div className="space-y-3">
                    {courses.map((course) => (
                      <CourseListItem 
                        key={course.id} 
                        course={course}
                        onClick={handleViewCourse}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="text-center text-gray-600 py-8">
                    <BookOpen className="h-12 w-12 mx-auto mb-3 opacity-30" />
                    Chưa có khóa học nào.<br />
                    Vui lòng quay lại sau!
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
          <div className="grid gap-4">
            <QuickLinks />
          </div>
        </section>
      </main>
    </div>
  );
}
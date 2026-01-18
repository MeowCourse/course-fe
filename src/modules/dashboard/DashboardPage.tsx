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
    <div className="min-h-screen bg-background">
      <main className="mx-auto max-w-6xl space-y-8 px-4 py-6">
        <section className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Bảng điều khiển</h1>
            <p className="text-sm text-muted-foreground">Tổng quan hoạt động học tập của bạn</p>
          </div>
          {/* <Button asChild>
            <Link href="/courses">Khám phá khóa học</Link>
          </Button> */}
        </section>

        <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <StatCard key={s.id} {...s} />
          ))}
        </section>

        <section className="grid gap-4 lg:grid-cols-3">
          <div className="grid gap-4 lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Khóa học có sẵn</CardTitle>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div className="space-y-3">
                    {[1, 2, 3].map((i) => (
                      <Skeleton key={i} className="h-28 w-full" />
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
                  <div className="text-center text-muted-foreground py-8">
                    Chưa có khóa học nào.<br />
                    Vui lòng quay lại sau!
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
          <div className="grid gap-4">
            <QuickLinks />
            {/* <Card>
              <CardHeader>
                <CardTitle className="text-base">Gợi ý cho bạn</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {courses.slice(0, 2).map((c) => (
                  <Link key={c.id} href={`/courses/${c.id}`} className="group block">
                    <div className="flex items-center justify-between rounded-lg border p-3 group-hover:bg-accent">
                      <div className="space-y-0.5">
                        <div className="font-medium">{c.title}</div>
                        <div className="text-xs text-muted-foreground">{c.category}</div>
                      </div>
                      <span className="text-xs text-muted-foreground">{c.lessons} bài học</span>
                    </div>
                  </Link>
                ))}
              </CardContent>
            </Card> */}
          </div>
        </section>
      </main>
    </div>
  );
}
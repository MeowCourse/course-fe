"use client";

import { BookOpen, LineChart, PlayCircle, Users } from "lucide-react";
import { DashboardHeader } from "@/modules/dashboard/components/DashboardHeader";
import { StatCard } from "@/modules/dashboard/components/StatCard";
import { CourseItem } from "@/modules/dashboard/components/CourseItem";
import { QuickLinks } from "@/modules/dashboard/components/QuickLinks";
import { type Course, type Stat } from "@/modules/dashboard/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const stats: Stat[] = [
  {
    id: "enrolled",
    label: "Khóa học đã ghi danh",
    value: 12,
    delta: { value: 8 },
    icon: <Users className="size-4 text-muted-foreground" />,
  },
  {
    id: "in-progress",
    label: "Đang học",
    value: 5,
    delta: { value: 12 },
    icon: <PlayCircle className="size-4 text-muted-foreground" />,
  },
  {
    id: "completed",
    label: "Hoàn thành",
    value: 7,
    delta: { value: 3 },
    icon: <BookOpen className="size-4 text-muted-foreground" />,
  },
  {
    id: "weekly",
    label: "Giờ học tuần này",
    value: 14,
    delta: { value: -5 },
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
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />
      <main className="mx-auto max-w-6xl space-y-8 px-4 py-6">
        <section className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Bảng điều khiển</h1>
            <p className="text-sm text-muted-foreground">Tổng quan hoạt động học tập của bạn</p>
          </div>
          <Button asChild>
            <Link href="/courses">Khám phá khóa học</Link>
          </Button>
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
                <CardTitle className="text-base">Khóa học đang học</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4 sm:grid-cols-2">
                {courses.map((c) => (
                  <CourseItem key={c.id} {...c} />
                ))}
              </CardContent>
            </Card>
          </div>
          <div className="grid gap-4">
            <QuickLinks />
            <Card>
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
            </Card>
          </div>
        </section>
      </main>
    </div>
  );
}
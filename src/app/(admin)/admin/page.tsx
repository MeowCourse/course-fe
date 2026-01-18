"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, BookOpen, BarChart3 } from "lucide-react";

const adminStats = [
  {
    title: "Tổng người dùng",
    value: "1,234",
    description: "Tăng 12% so với tháng trước",
    icon: Users,
  },
  {
    title: "Khóa học",
    value: "56",
    description: "8 khóa học mới tuần này",
    icon: BookOpen,
  },
  {
    title: "Doanh thu",
    value: "₫45,231,000",
    description: "Tăng 8% so với tháng trước",
    icon: BarChart3,
  },
];

export default function AdminHomePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Bảng điều khiển Admin</h1>
        <p className="text-muted-foreground">
          Chào mừng bạn đến với trang quản trị ITMC Courses.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {adminStats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">{stat.description}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
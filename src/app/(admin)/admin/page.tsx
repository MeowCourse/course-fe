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
        <h1 className="text-4xl font-bold tracking-tight text-gray-900">Bảng điều khiển Admin</h1>
        <p className="text-gray-600 mt-2 text-base">
          Chào mừng bạn đến với trang quản trị ITMC Courses.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {adminStats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card 
              key={stat.title}
              className="border-0 shadow-lg rounded-2xl bg-white hover:shadow-xl transition-shadow"
            >
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-semibold text-gray-700">{stat.title}</CardTitle>
                <div style={{ color: "#2D9CDB" }}>
                  <Icon className="h-5 w-5" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
                <p className="text-xs text-gray-600 mt-1">{stat.description}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
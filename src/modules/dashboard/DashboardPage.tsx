"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { BookOpen, FileText, Award, ClipboardList } from "lucide-react";

import { CourseGridCard } from "@/modules/dashboard/components/CourseGridCard";
import { type Course } from "@/modules/dashboard/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { getCourses, Course as APICourse } from "@/modules/admin/course/course.api";
import { QuickLinks } from "./components/QuickLinks";

const quickAccessLinks = [
  {
    id: "my-courses",
    label: "Khóa học của tôi",
    icon: BookOpen,
    href: "/my-courses",
  },
  {
    id: "certificates",
    label: "Chứng chỉ",
    icon: Award,
    href: "/certificates",
  },
  {
    id: "request-to-test",
    label: "Yêu cầu thi",
    icon: ClipboardList,
    href: "/request-to-test",
  },
  {
    id: "library",
    label: "Thư viện",
    icon: FileText,
    href: "/library",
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

  const handleQuickAccessClick = (href: string, id: string) => {
    // Features under development
    if (id === "certificates" || id === "request-to-test") {
      const featureName = id === "certificates" ? "Chứng chỉ" : "Yêu cầu thi";
      alert(`Tính năng "${featureName}" đang được phát triển. Vui lòng quay lại sau!`);
      return;
    }
    router.push(href);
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

      <style>{`
        @keyframes pulse-scale {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.02); }
        }
        @keyframes slide-up {
          0% { transform: translateY(0); opacity: 0.8; }
          100% { transform: translateY(-4px); opacity: 1; }
        }
        .quick-access-btn {
          animation: slide-up 0.5s ease-out forwards;
        }
        .quick-access-btn:hover {
          animation: pulse-scale 0.6s ease-in-out;
        }
      `}</style>

      <main className="mx-auto max-w-6xl space-y-8 px-4 py-6 relative z-10">
        <section className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-gray-900">Bảng điều khiển</h1>
            <p className="text-base text-gray-600 mt-2">Tổng quan hoạt động học tập của bạn</p>
          </div>
        </section>

        <section className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {quickAccessLinks.map(({ id, label, icon: Icon, href }) => (
            <div
              key={id}
              onClick={() => handleQuickAccessClick(href, id)}
              className="quick-access-btn cursor-pointer group relative flex flex-col items-center justify-center gap-3 rounded-2xl border-2 p-5 bg-white transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 overflow-hidden"
              style={{ 
                borderColor: id === "library" ? "#F57C21" : id === "certificates" ? "#9C27B0" : id === "request-to-test" ? "#FF6B6B" : "#2D9CDB"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = id === "library" ? "#F57C21" : id === "certificates" ? "#9C27B0" : id === "request-to-test" ? "#FF6B6B" : "#2D9CDB";
                e.currentTarget.style.backgroundColor = id === "library" ? "#FFF7F0" : id === "certificates" ? "#F3E5F5" : id === "request-to-test" ? "#FFEBEE" : "#EFF6FF";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#FFFFFF";
              }}
            >
              {/* Animated background gradient */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300" 
                style={{
                  background: `linear-gradient(135deg, ${id === "library" ? "#F57C21" : id === "certificates" ? "#9C27B0" : id === "request-to-test" ? "#FF6B6B" : "#2D9CDB"}, transparent)`,
                  pointerEvents: "none"
                }}
              />
              
              {/* Icon with animation */}
              <div className="relative z-10 p-4 rounded-xl transition-all duration-300 group-hover:scale-110"
                style={{
                  backgroundColor: id === "library" ? "#FFE5CC" : id === "certificates" ? "#E8D5F2" : id === "request-to-test" ? "#FFD1D1" : "#CCE5FF"
                }}
              >
                <Icon 
                  className="size-8 transition-transform duration-300 group-hover:rotate-6" 
                  style={{ color: id === "library" ? "#F57C21" : id === "certificates" ? "#9C27B0" : id === "request-to-test" ? "#FF6B6B" : "#2D9CDB" }}
                />
              </div>
              
              {/* Text content */}
              <div className="relative z-10 text-center flex flex-col gap-2">
                <span className="text-base font-bold text-gray-900 group-hover:text-lg transition-all">{label}</span>
                <div className="h-0.5 w-0 group-hover:w-12 mx-auto transition-all duration-300"
                  style={{ backgroundColor: id === "library" ? "#F57C21" : id === "certificates" ? "#9C27B0" : id === "request-to-test" ? "#FF6B6B" : "#2D9CDB" }}
                />
              </div>
            </div>
          ))}
        </section>

        <section className="grid gap-4 lg:grid-cols-1">
          <Card className="border-0 shadow-lg rounded-2xl bg-white/95 backdrop-blur-sm">
            <CardHeader className="border-b border-gray-200 pb-4">
              <CardTitle className="text-lg font-semibold text-gray-900">Khóa học có sẵn</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <Skeleton key={i} className="h-80 w-full rounded-xl" />
                  ))}
                </div>
              ) : courses.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {courses.map((course) => (
                    <CourseGridCard 
                      key={course.id} 
                      course={course}
                      onClick={handleViewCourse}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center text-gray-600 py-12">
                  <BookOpen className="h-12 w-12 mx-auto mb-3 opacity-30" />
                  Chưa có khóa học nào.<br />
                  Vui lòng quay lại sau!
                </div>
              )}
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
    
  );
}
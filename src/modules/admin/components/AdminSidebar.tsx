"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  Users,
  BookOpen,
  Library,
  Home,
  LogOut,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import Image from "next/image";

const menuItems = [
  {
    title: "Tổng quan",
    url: "/admin",
    icon: LayoutDashboard,
  },
  {
    title: "Quản lý người dùng",
    url: "/admin/user",
    icon: Users,
  },
  {
    title: "Quản lý khóa học",
    url: "/admin/courses",
    icon: BookOpen,
  },
  {
    title: "Quản lý thư viện",
    url: "/admin/library",
    icon: Library,
  },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <>
      <style>{`
        [data-sidebar] {
          background-color: #FFFFFF !important;
          border-right: 1px solid #E5E7EB;
          color: #1F2937 !important;
        }
        .sidebar-menu-button {
          color: #374151 !important;
        }
        .sidebar-menu-button:hover {
          color: #1F2937 !important;
        }
      `}</style>
      <Sidebar collapsible="icon">
      <SidebarHeader>
        <div className="flex items-center gap-2 px-4 py-2">
          <Image src="/logo.png" alt="ITMC Courses" width={32} height={32} className="h-8 w-8 rounded-full" />
          <span className="font-bold text-sidebar-foreground group-data-[collapsible=icon]:hidden" style={{ color: "#2D9CDB" }}>
            ITMC Courses Admin
          </span>
        </div>
      </SidebarHeader>
      
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-gray-900 font-bold text-sm">Quản trị</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => {
                const isActive = pathname === item.url;
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton 
                      asChild 
                      isActive={isActive}
                      className={isActive ? "bg-blue-100 text-gray-900" : "text-gray-700 hover:text-gray-900"}
                      style={isActive ? { color: "#2D9CDB" } : {}}
                    >
                      <Link href={item.url}>
                        <item.icon className="size-4" />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild style={{ color: "#2D9CDB" }}>
              <Link href="/">
                <Home className="size-4" />
                <span>Về trang chính</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <Button
              variant="ghost"
              className="w-full justify-start px-2 py-1.5 h-8 font-normal text-red-600 hover:bg-red-50"
              onClick={() => {
                localStorage.removeItem('accessToken');
                window.location.href = '/auth/login';
              }}
            >
              <LogOut className="size-4 mr-2" />
              <span className="group-data-[collapsible=icon]:hidden">Đăng xuất</span>
            </Button>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      
      <SidebarRail />
    </Sidebar>
    </>
  );
}
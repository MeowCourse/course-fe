"use client";

import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Bell, Settings } from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { openSettings } from "@/modules/dashboard/dashboard.slice";
import { useAppDispatch } from "@/store/hooks";

function getBreadcrumbItems(pathname: string) {
  const segments = pathname.split('/').filter(Boolean);
  const items = [];
  
  if (segments.length > 0 && segments[0] === 'admin') {
    items.push({ label: 'Admin', href: '/admin' });
    
    if (segments.length > 1) {
      switch (segments[1]) {
        case 'user':
          items.push({ label: 'Quản lý người dùng', href: '/admin/user' });
          break;
        case 'courses':
          items.push({ label: 'Quản lý khóa học', href: '/admin/courses' });
          break;
        case 'settings':
          items.push({ label: 'Cài đặt', href: '/admin/settings' });
          break;
        default:
          items.push({ label: segments[1], href: `/${segments.slice(0, 2).join('/')}` });
      }
    }
  }
  
  return items;
}

export function AdminHeader() {
  const pathname = usePathname();
  const breadcrumbItems = getBreadcrumbItems(pathname);
  const dispatch = useAppDispatch();

  return (
    <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12 border-b border-gray-200 bg-white/80">
      <div className="flex items-center gap-2 px-4">
        <SidebarTrigger className="-ml-1" style={{ color: "#2D9CDB" }} />
        <Separator orientation="vertical" className="mr-2 h-4 bg-gray-300" />
        
        <Breadcrumb>
          <BreadcrumbList>
            {breadcrumbItems.map((item, index) => (
              <div key={item.href} className="flex items-center">
                {index > 0 && <BreadcrumbSeparator className="mx-2" style={{ color: "#9CA3AF" }} />}
                <BreadcrumbItem>
                  {index === breadcrumbItems.length - 1 ? (
                    <BreadcrumbPage className="text-gray-900 font-semibold">{item.label}</BreadcrumbPage>
                  ) : (
                    <BreadcrumbLink asChild>
                      <Link href={item.href} style={{ color: "#2D9CDB" }} className="hover:text-blue-700">
                        {item.label}
                      </Link>
                    </BreadcrumbLink>
                  )}
                </BreadcrumbItem>
              </div>
            ))}
          </BreadcrumbList>
        </Breadcrumb>
      </div>
      
      <div className="ml-auto flex items-center gap-2 px-4">
        <Button 
          variant="ghost" 
          size="icon" 
          aria-label="Notifications"
          style={{ color: "#2D9CDB" }}
          className="hover:bg-blue-50"
        >
          <Bell className="size-4" />
        </Button>

        <Button 
          variant="ghost" 
          size="icon" 
          aria-label="Settings" 
          onClick={() => dispatch(openSettings())}
          style={{ color: "#2D9CDB" }}
          className="hover:bg-blue-50"
        >
          <Settings className="size-4" />
        </Button>
      </div>
    </header>
  );
}
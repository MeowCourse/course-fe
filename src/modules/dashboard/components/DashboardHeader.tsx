"use client";

import { Bell, LogOut, Search, Settings, User } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { openSettings } from "@/modules/dashboard/dashboard.slice";
import dynamic from "next/dynamic";
import Image from "next/image";
import { RootState } from "@/store";

const SettingsDialog = dynamic(() => import("@/modules/dashboard/components/SettingsDialog"), { ssr: false });

export function DashboardHeader() {
  const dispatch = useAppDispatch();
  const role = useAppSelector((state: RootState) => state.auth.user?.role);
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-6xl items-center px-4">
        <Link href="/" className="flex items-center gap-2 text-base font-semibold">
          <Image src="/logo.jpg" alt="ITMC Courses Logo" width={32} height={32} className="h-8 w-8 rounded-full" />
          ITMC COURSES
        </Link>

        <div className="flex-1 flex justify-center">
          <div className="hidden items-center gap-2 rounded-md border px-2 md:flex">
            <Search className="size-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Tìm khóa học, bài học..."
              className="h-8 w-96 border-0 bg-transparent p-0 text-sm focus-visible:ring-0 focus-visible:ring-offset-0"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          {role === 'admin' && (
            <Button variant="outline" size="sm" asChild>
              <Link href="/admin">
                <Settings className="size-4 mr-2" />
                Admin
              </Link>
            </Button>
          )}
          <Button variant="ghost" size="icon" aria-label="Notifications">
            <Bell className="size-4" />
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Avatar className="h-6 w-6 cursor-pointer">
                <AvatarImage src="/avatars/default.png" alt="User avatar" />
                <AvatarFallback><User className="size-4" /></AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => dispatch(openSettings())}>
                <Settings className="mr-2 size-4" />
                <span>Settings</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => {
                localStorage.removeItem('accessToken');
                window.location.href = '/auth/login';
              }}>
                <LogOut className="mr-2 size-4" />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      <SettingsDialog />
    </header>
  );
}

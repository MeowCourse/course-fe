"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAppSelector } from "@/store/hooks";
import { selectAuth } from "@/modules/auth/auth.slice";
import { isAdmin } from "@/lib/auth-utils";
import type { UserDto } from "@/modules/auth/auth.types";

export function AdminGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname() || "/";
  const [ready, setReady] = useState(false);
  const { user, token } = useAppSelector(selectAuth);

  useEffect(() => {
    const isAdminRoute = pathname.startsWith("/admin");

    if (!isAdminRoute) {
      setReady(true);
      return;
    }

    // Ưu tiên đọc từ store, fallback localStorage
    const lsToken = typeof window !== "undefined" ? localStorage.getItem("accessToken") : null;
    const lsUserStr = typeof window !== "undefined" ? localStorage.getItem("user") : null;
    let lsUser: UserDto | null = null;
    if (lsUserStr) {
      try {
        lsUser = JSON.parse(lsUserStr) as UserDto;
      } catch {
        lsUser = null;
      }
    }

    const effectiveToken = token || lsToken;
    const effectiveUser = user || lsUser;

    if (!effectiveToken) {
      const search = new URLSearchParams({ returnTo: pathname }).toString();
      router.replace(`/login?${search}`);
      return;
    }

    if (!isAdmin(effectiveUser)) {
      router.replace("/");
      return;
    }

    setReady(true);
  }, [pathname, router, token, user]);

  if (!ready) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="mt-2 text-sm text-muted-foreground">Đang kiểm tra quyền truy cập...</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}

"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Chỉ kiểm tra trên client
    const token = typeof window !== "undefined" ? localStorage.getItem("accessToken") : null;

    const publicPaths = ["/login"]; // Các route không cần đăng nhập
    const isPublic = publicPaths.includes(pathname);

    if (!token && !isPublic) {
      router.replace("/login");
      return;
    }

    if (token && isPublic) {
      router.replace("/");
      return;
    }

    setReady(true);
  }, [pathname, router]);

  if (!ready) return null;

  return <>{children}</>;
}
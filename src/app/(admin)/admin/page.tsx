"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AdminHomePage() {
  return (
    <div className="space-y-4">
      <p>Chào mừng bạn đến trang quản trị.</p>
      <div className="flex gap-2">
        <Button asChild>
          <Link href="/admin/user">Quản lý người dùng</Link>
        </Button>
      </div>
    </div>
  );
}
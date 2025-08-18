import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, BookOpen, ListChecks, PlusCircle, GraduationCap, User, Settings, BarChart3 } from "lucide-react";

const links = [
  { href: "/courses", label: "Tất cả khóa học", icon: BookOpen },
  { href: "/my-learning", label: "Khóa học của tôi", icon: ListChecks },
  { href: "/courses/new", label: "Tạo khóa học", icon: PlusCircle },
  { href: "/profile", label: "Hồ sơ cá nhân", icon: User },
  { href: "/analytics", label: "Thống kê học tập", icon: BarChart3 },
  { href: "/settings", label: "Cài đặt", icon: Settings },
];

export function QuickLinks() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Truy cập nhanh</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-3">
        {links.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className="group flex items-center justify-between rounded-lg border p-3 transition-colors hover:bg-accent"
          >
            <div className="flex items-center gap-3">
              <Icon className="size-4" />
              <span className="text-sm">{label}</span>
            </div>
            <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
          </Link>
        ))}
      </CardContent>
    </Card>
  );
}
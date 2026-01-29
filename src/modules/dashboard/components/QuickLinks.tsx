
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, FileText } from "lucide-react";

const links = [
  { href: "/library", label: "Thư viện tài liệu", icon: FileText },
];

export function QuickLinks() {
  return (
    <Card className="border-0 shadow-lg rounded-2xl bg-white hover:shadow-xl transition-shadow">
      <CardHeader className="border-b border-gray-200 pb-4">
        <CardTitle className="text-lg font-semibold text-gray-900">Truy cập nhanh</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-3 pt-4">
        {links.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className="group flex items-center justify-between rounded-xl border border-gray-200 p-4 transition-all duration-200 hover:border-blue-400 hover:shadow-md hover:bg-blue-50"
            style={{ 
              borderColor: "#E5E7EB"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "#2D9CDB";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "#E5E7EB";
            }}
          >
            <div className="flex items-center gap-3">
              <Icon 
                className="size-5 transition-colors" 
                style={{ color: "#2D9CDB" }}
              />
              <span className="text-base font-medium text-gray-900">{label}</span>
            </div>
            <ArrowRight 
              className="size-4 transition-all duration-200 group-hover:translate-x-1" 
              style={{ color: "#2D9CDB" }}
            />
          </Link>
        ))}
      </CardContent>
    </Card>
  );

}
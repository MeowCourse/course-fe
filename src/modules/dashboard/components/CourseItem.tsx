import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { type Course } from "@/modules/dashboard/types";

export function CourseItem({ title, category, progress, lessons, updatedAt }: Course) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{title}</CardTitle>
        <CardDescription>{category}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
          <div
            className="h-full bg-primary transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>{lessons} bài học</span>
          <span>Cập nhật {new Date(updatedAt).toLocaleDateString("vi-VN")}</span>
        </div>
      </CardContent>
    </Card>
  );
}
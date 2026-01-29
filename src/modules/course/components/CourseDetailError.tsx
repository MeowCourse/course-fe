import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

interface CourseDetailErrorProps {
  error?: string | null;
}

export function CourseDetailError({ error }: CourseDetailErrorProps) {
  const router = useRouter();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center py-12">
        <div className="mx-auto h-24 w-24 rounded-full bg-muted flex items-center justify-center mb-4">
          <AlertTriangle className="h-12 w-12 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-semibold mb-2">
          {error ? "Lỗi tải khóa học" : "Không tìm thấy khóa học"}
        </h3>
        <p className="text-muted-foreground mb-4">
          {error ? `Có lỗi xảy ra: ${error}` : "Khóa học này không tồn tại hoặc đã bị xóa."}
        </p>
        <Button onClick={() => router.push('/courses')} variant="default">
          Quay lại danh sách khóa học
        </Button>
      </div>
    </div>
  );
}
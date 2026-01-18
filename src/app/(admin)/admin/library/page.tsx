"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { BookOpen } from "lucide-react";
import { 
  LibraryCreateDialog, 
  LibraryTable
} from "@/modules/admin/library/components";
import { 
  getLibraryEntries, 
  type LibraryEntry 
} from "@/modules/admin/library/library.api";
import { toast } from "sonner";

export default function LibraryPage() {
  const [libraries, setLibraries] = useState<LibraryEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLibraries();
  }, []);

  const fetchLibraries = async () => {
    try {
      setLoading(true);
      const data = await getLibraryEntries();
      setLibraries(data);
    } catch (error) {
      console.error("Error fetching libraries:", error);
      toast.error("Có lỗi xảy ra khi tải danh sách thư viện");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-lg">Đang tải...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Quản lý thư viện</h1>
          <p className="text-muted-foreground mt-2">
            Quản lý các tài liệu và tệp tin trong thư viện
          </p>
        </div>
        
        <LibraryCreateDialog onSuccess={fetchLibraries} />
      </div>

      <Separator />

      {/* Content */}
      {libraries.length === 0 ? (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-16">
            <BookOpen className="h-16 w-16 text-muted-foreground mb-4" />
            <CardTitle className="text-xl mb-2">Chưa có thư viện nào</CardTitle>
            <CardDescription className="text-center mb-6 max-w-sm">
              Bạn chưa tạo thư viện nào. Hãy tạo thư viện đầu tiên để bắt đầu quản lý tài liệu.
            </CardDescription>
            <LibraryCreateDialog onSuccess={fetchLibraries} />
          </CardContent>
        </Card>
      ) : (
        <LibraryTable
          entries={libraries}
          onUpdate={fetchLibraries}
        />
      )}
    </div>
  );
}
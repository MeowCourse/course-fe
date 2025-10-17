"use client";

import { useState, useEffect } from 'react';
import { BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchLibraries } from '@/modules/library/library.thunks';
import LibraryCard from '@/modules/library/components/LibraryCard';
import { isAdmin } from '@/lib/auth-utils';
import { LibraryCreateDialog } from '@/modules/admin/library/components/LibraryCreateDialog';
import { useImageLoader } from '@/hooks/useImageLoader';

export default function LibraryPage() {
  const dispatch = useAppDispatch();
  const { libraries, loading, error } = useAppSelector((state) => state.library);
  
  console.log("LibraryPage libraries: ", libraries);

  const thumbnailIds = libraries.map(lib => lib.thumbnailId).filter(Boolean) as string[];
  const imageUrls = useImageLoader(thumbnailIds);

  useEffect(() => {
    dispatch(fetchLibraries({}));
  }, [dispatch]);

  const handleRetry = () => {
    dispatch(fetchLibraries({}));
  };

  if (loading) {
    return (
      <div className="container mx-auto p-6">
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
            <p className="text-muted-foreground">Đang tải danh sách thư viện...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto p-6">
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="text-red-500 text-4xl mb-4">⚠️</div>
            <h3 className="text-lg font-medium mb-2">Có lỗi xảy ra</h3>
            <p className="text-muted-foreground mb-4">{error}</p>
            <Button onClick={handleRetry} variant="outline">
              Thử lại
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold mb-2">Thư viện tài liệu</h1>
            <p className="text-muted-foreground">
              Chọn một thư viện để xem các tài liệu bên trong.
            </p>
          </div>
          {isAdmin() && (
            <LibraryCreateDialog onSuccess={() => handleRetry()} />
          )}
        </div>
      </div>

      {libraries.length === 0 ? (
        <div className="text-center py-12">
          <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">Không tìm thấy thư viện</h3>
          <p className="text-muted-foreground mb-4">
            Chưa có thư viện nào được tạo
          </p>
        </div>
      ) : (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {libraries.map((library) => (
            <LibraryCard key={library.id} library={library} imageUrls={imageUrls} />
          ))}
        </div>
      )}
    </div>
  );
}
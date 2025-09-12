"use client";

import { useState, useEffect, useCallback } from 'react';
import { BookOpen, FileText } from 'lucide-react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getLibraryDocuments, LibraryDocument } from '../../modules/library/library.api';
import { getMediaFile } from '@/lib/storage.api';

export default function LibraryPage() {
  const [libraries, setLibraries] = useState<LibraryDocument[]>([]);
  const [imageUrls, setImageUrls] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchLibraries = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await getLibraryDocuments();
      setLibraries(response);
    } catch (err) {
      console.error('Error fetching libraries:', err);
      setError('Không thể tải danh sách thư viện. Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLibraries();
  }, [fetchLibraries]);

  useEffect(() => {
    const fetchImages = async () => {
      const newImageUrls: Record<string, string> = {};
      
      for (const doc of libraries) {
        if (doc.thumbnailId && !imageUrls[doc.thumbnailId]) {
          try {
            const blob = await getMediaFile(doc.thumbnailId, 'image');
            const url = URL.createObjectURL(blob);
            newImageUrls[doc.thumbnailId] = url;
          } catch (error) {
            console.error('Error fetching image:', error);
            // Đánh dấu là lỗi để không thử tải lại
            newImageUrls[doc.thumbnailId] = 'error';
          }
        }
      }
      
      if (Object.keys(newImageUrls).length > 0) {
        setImageUrls(prev => ({ ...prev, ...newImageUrls }));
      }
    };

    if (libraries.length > 0) {
      fetchImages();
    }

    // Hàm dọn dẹp để thu hồi các object URL
    return () => {
      Object.values(imageUrls).forEach(url => {
        if (url.startsWith('blob:')) {
          URL.revokeObjectURL(url);
        }
      });
    };
  }, [libraries, imageUrls]);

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
            <Button onClick={fetchLibraries} variant="outline">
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
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {libraries.map((library) => {
            const imageUrl = library.thumbnailId ? imageUrls[library.thumbnailId] : null;

            return (
              <a href={`/library/${library.id}`} key={library.id} className="block">
                <Card className="hover:shadow-lg transition-shadow group cursor-pointer h-full">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="text-2xl mb-2">📚</div>
                      <Badge variant={library.visible ? "default" : "secondary"} className="text-xs">
                        {library.visible ? "Công khai" : "Riêng tư"}
                      </Badge>
                    </div>
                    <CardTitle className="text-base line-clamp-2 group-hover:text-primary transition-colors">
                      {library.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="aspect-video bg-muted rounded-md overflow-hidden flex items-center justify-center">
                      {imageUrl && imageUrl !== 'error' ? (
                          <Image
                            src={imageUrl}
                            alt={library.title}
                            width={300}
                            height={200}
                            className="w-full h-full object-cover"
                          />
                      ) : library.thumbnailId ? (
                        <p className="text-xs text-muted-foreground">{imageUrl === 'error' ? 'Lỗi ảnh' : 'Đang tải...'}</p>
                      ) : (
                        <FileText className="h-8 w-8 text-muted-foreground" />
                      )}
                    </div>
                  </CardContent>
                </Card>
              </a>
            );
          })}
        </div>
      )}
    </div>
  );
}
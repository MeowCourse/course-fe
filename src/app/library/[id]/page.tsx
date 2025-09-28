"use client";

import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, FileText } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { getLibraryDocumentById } from '../../../modules/library/library.api';
import type { ApiLibraryDetail } from '../../../modules/library/types';
import { getMediaFile } from '@/lib/storage.api';
import { isAdmin } from '@/lib/auth-utils';
import { AddDocumentDialog } from '@/modules/admin/library/components/AddDocumentDialog';
import type { FileMetadata } from '@/modules/library/types';


export default function LibraryDetailPage() {
  const [id, setId] = useState<string | null>(null);
  const [library, setLibrary] = useState<ApiLibraryDetail | null>(null);
  const [imageUrls, setImageUrls] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const pathParts = window.location.pathname.split('/');
    const docId = pathParts.pop() || null;
    setId(docId);
  }, []);

  const fetchLibraryData = useCallback(async () => {
    if (!id) return;
    try {
      setLoading(true);
      setError(null);
      
      // Giả sử getLibraryDocumentById trả về cấu trúc { data: { ... } }
      const response = await getLibraryDocumentById(id);
      setLibrary(response);

    } catch (err) {
      console.error('Error fetching library data:', err);
      setError('Không thể tải thông tin thư viện. Vui lòng thử lại sau.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    if (id) {
      fetchLibraryData();
    }
  }, [id, fetchLibraryData]);
  
  // useEffect để tìm nạp hình ảnh cho các file
  useEffect(() => {
    const fetchImages = async () => {
      if (!library?.filesMetadata) return;

      const newImageUrls: Record<string, string> = {};
      
      for (const file of library.filesMetadata) {
        if (file.thumbnailId && !imageUrls[file.thumbnailId]) {
          try {
            const blob = await getMediaFile(file.thumbnailId, 'image');
            const url = URL.createObjectURL(blob);
            newImageUrls[file.thumbnailId] = url;
          } catch (error) {
            console.error('Error fetching image:', error);
            newImageUrls[file.thumbnailId] = 'error';
          }
        }
      }
      
      if (Object.keys(newImageUrls).length > 0) {
        setImageUrls(prev => ({ ...prev, ...newImageUrls }));
      }
    };

    fetchImages();

    // Hàm dọn dẹp
    return () => {
      Object.values(imageUrls).forEach(url => {
        if (url.startsWith('blob:')) {
          URL.revokeObjectURL(url);
        }
      });
    };
  }, [library?.filesMetadata, imageUrls]);


  if (loading) {
    return (
      <div className="container mx-auto p-6">
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
            <p className="text-muted-foreground">Đang tải thư viện...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !library) {
    return (
      <div className="container mx-auto p-6">
        <div className="flex flex-col items-center justify-center h-96 gap-4">
          <div className="text-center">
            <p className="text-destructive text-lg mb-4">{error || 'Không tìm thấy thư viện'}</p>
          </div>
          <Button asChild>
            <Link href="/library">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Quay lại danh sách
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-4">
            <Button variant="outline" size="sm" asChild>
              <Link href="/library">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Thư viện tài liệu
              </Link>
            </Button>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">{library.title}</h1>
            <Badge variant={library.visible ? "default" : "secondary"} className="text-xs">
              {library.visible ? "Công khai" : "Riêng tư"}
            </Badge>
          </div>
          {isAdmin() && (
            <AddDocumentDialog 
              libraryId={library.id} 
              onSuccess={fetchLibraryData}
            />
          )}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {library.filesMetadata.map((file: FileMetadata, index: number) => {
          const imageUrl = file.thumbnailId ? imageUrls[file.thumbnailId] : null;

          return (
            <a href={`/library/${library.id}/${file.id}`} key={file.id || index} className="block">
                <Card className="flex flex-col h-full hover:shadow-lg transition-shadow group cursor-pointer">
                  <CardHeader>
                      <CardTitle className="text-sm line-clamp-2 group-hover:text-primary transition-colors">Tài liệu #{index + 1}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow flex flex-col justify-between">
                    <div className="aspect-video bg-muted rounded-md overflow-hidden flex items-center justify-center mb-4">
                      {imageUrl && imageUrl !== 'error' ? (
                        <Image
                           src={imageUrl}
                           alt={`Tài liệu ${index + 1}`}
                           width={300}
                           height={200}
                           className="w-full h-full object-cover"
                         />
                      ) : file.thumbnailId ? (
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
    </div>
  );
}
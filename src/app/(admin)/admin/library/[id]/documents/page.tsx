'use client';

import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getLibraryDocumentById, uploadMedia, addMedia } from '@/modules/library/library.api';
import { LibraryDocument } from '@/modules/library/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import Image from 'next/image';
import { Upload, FileText, Plus } from 'lucide-react';

export default function LibraryDocumentsPage() {
  const params = useParams();
  const libraryId = params.id as string;
  const [library, setLibrary] = useState<LibraryDocument | null>(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);
  const [pdfFile, setPdfFile] = useState<File | null>(null);

  useEffect(() => {
    loadLibrary();
  }, [libraryId]);

  const loadLibrary = async () => {
    try {
      setLoading(true);
      const data = await getLibraryDocumentById(libraryId);
      setLibrary(data);
    } catch (error) {
      console.error('Error loading library:', error);
      toast.error('Không thể tải thông tin thư viện');
    } finally {
      setLoading(false);
    }
  };

  const handleUploadDocument = async () => {
    if (!thumbnailFile || !pdfFile) {
      toast.error('Vui lòng chọn cả thumbnail và file PDF');
      return;
    }

    try {
      setUploading(true);
      
      // Upload thumbnail
      const thumbnailResponse = await uploadMedia(libraryId, thumbnailFile);
      const thumbnailId = thumbnailResponse.data.data.id;
      
      // Upload PDF
      const pdfResponse = await uploadMedia(libraryId, pdfFile);
      const fileId = pdfResponse.data.data.id;
      
      // Add media document
      await addMedia(libraryId, {
        fileId,
        thumbnailId,
      });
      
      toast.success('Tài liệu đã được thêm thành công');
      setThumbnailFile(null);
      setPdfFile(null);
      loadLibrary(); // Reload to show new document
    } catch (error) {
      console.error('Error uploading document:', error);
      toast.error('Không thể thêm tài liệu');
    } finally {
      setUploading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto mb-4"></div>
          <p>Đang tải...</p>
        </div>
      </div>
    );
  }

  if (!library) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">Không tìm thấy thư viện</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-2">{library.title}</h1>
        <p className="text-gray-600">{library.description}</p>
      </div>

      {/* Upload new document section */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plus className="h-5 w-5" />
            Thêm tài liệu mới
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="thumbnail">Thumbnail</Label>
              <Input
                id="thumbnail"
                type="file"
                accept="image/*"
                onChange={(e) => setThumbnailFile(e.target.files?.[0] || null)}
              />
              {thumbnailFile && (
                <p className="text-sm text-gray-500 mt-1">
                  Đã chọn: {thumbnailFile.name}
                </p>
              )}
            </div>
            <div>
              <Label htmlFor="pdf">File PDF</Label>
              <Input
                id="pdf"
                type="file"
                accept=".pdf"
                onChange={(e) => setPdfFile(e.target.files?.[0] || null)}
              />
              {pdfFile && (
                <p className="text-sm text-gray-500 mt-1">
                  Đã chọn: {pdfFile.name}
                </p>
              )}
            </div>
          </div>
          <Button 
            onClick={handleUploadDocument}
            disabled={uploading || !thumbnailFile || !pdfFile}
            className="w-full"
          >
            {uploading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Đang tải lên...
              </>
            ) : (
              <>
                <Upload className="h-4 w-4 mr-2" />
                Thêm tài liệu
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Documents list */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Danh sách tài liệu
          </CardTitle>
        </CardHeader>
        <CardContent>
          {library.documents && library.documents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {library.documents.map((doc, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="aspect-video relative mb-3 bg-gray-100 rounded-md overflow-hidden">
                      {doc.thumbnailId ? (
                        <Image
                          src={`/api/storage/${doc.thumbnailId}`}
                          alt={`Document ${index + 1}`}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex items-center justify-center h-full">
                          <FileText className="h-8 w-8 text-gray-400" />
                        </div>
                      )}
                    </div>
                    <div className="space-y-2">
                      <p className="text-sm font-medium">Tài liệu {index + 1}</p>
                      {doc.fileId && (
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="w-full"
                          onClick={() => window.open(`/api/storage/${doc.fileId}`, '_blank')}
                        >
                          <FileText className="h-4 w-4 mr-2" />
                          Xem PDF
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">Chưa có tài liệu nào trong thư viện này</p>
              <p className="text-sm text-gray-400">Sử dụng form bên trên để thêm tài liệu mới</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
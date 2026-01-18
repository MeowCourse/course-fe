'use client';

import { FileMetadata } from '@/modules/library/library.api';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { FileText, Eye, Download } from 'lucide-react';
import { useState, useEffect } from 'react';
import { getMediaFile } from '@/lib/storage.api';

interface DocumentsTableProps {
  documents: FileMetadata[];
  onUpdate?: () => void;
}

export function DocumentsTable({ documents }: DocumentsTableProps) {
  const [imageUrls, setImageUrls] = useState<Record<string, string>>({});

  // Fetch images for documents with thumbnailId
  useEffect(() => {
    const fetchImages = async () => {
      const newImageUrls: Record<string, string> = {};
      
      for (const doc of documents) {
        if (doc.thumbnailId && !imageUrls[doc.thumbnailId]) {
          try {
            const blob = await getMediaFile(doc.thumbnailId, 'image');
            const url = URL.createObjectURL(blob);
            newImageUrls[doc.thumbnailId] = url;
          } catch (error) {
            console.error('Error fetching image:', error);
          }
        }
      }
      
      if (Object.keys(newImageUrls).length > 0) {
        setImageUrls(prev => ({ ...prev, ...newImageUrls }));
      }
    };

    fetchImages();

    // Cleanup function to revoke object URLs
    return () => {
      Object.values(imageUrls).forEach(url => {
        if (url.startsWith('blob:')) {
          URL.revokeObjectURL(url);
        }
      });
    };
  }, [documents, imageUrls]);

  const handleViewPDF = async (fileId: string) => {
    try {
      const blob = await getMediaFile(fileId, 'image'); // API supports both image and PDF
      const url = URL.createObjectURL(blob);
      window.open(url, '_blank');
    } catch (error) {
      console.error('Error opening PDF:', error);
    }
  };

  const handleDownloadPDF = async (fileId: string, index: number) => {
    try {
      const blob = await getMediaFile(fileId, 'image');
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `document-${index + 1}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error downloading PDF:', error);
    }
  };

  if (documents.length === 0) {
    return (
      <div className="text-center py-8">
        <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <p className="text-gray-500">Chưa có tài liệu nào trong thư viện này</p>
        <p className="text-sm text-gray-400">Sử dụng nút &quot;Thêm tài liệu&quot; để thêm tài liệu mới</p>
      </div>
    );
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Thumbnail</TableHead>
            <TableHead>Tài liệu</TableHead>
            <TableHead>Trạng thái</TableHead>
            <TableHead className="text-right">Thao tác</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {documents.map((doc, index) => (
            <TableRow key={index}>
              <TableCell>
                {doc.thumbnailId && imageUrls[doc.thumbnailId] ? (
                  <Image
                    src={imageUrls[doc.thumbnailId]}
                    alt={`Document ${index + 1}`}
                    className="w-12 h-12 object-cover rounded-md"
                    width={48}
                    height={48}
                  />
                ) : doc.thumbnailId ? (
                  <div className="w-12 h-12 bg-gray-100 rounded-md flex items-center justify-center">
                    <span className="text-xs text-gray-500">Loading...</span>
                  </div>
                ) : (
                  <div className="w-12 h-12 bg-gray-200 rounded-md flex items-center justify-center">
                    <FileText className="h-6 w-6 text-gray-400" />
                  </div>
                )}
              </TableCell>
              <TableCell className="font-medium">
                <div className="max-w-[200px] truncate" title={`Tài liệu ${index + 1}`}>
                  Tài liệu {index + 1}
                </div>
              </TableCell>
              <TableCell>
                <div className="flex flex-col gap-1">
                  <Badge variant={doc.thumbnailId ? 'default' : 'secondary'}>
                    {doc.thumbnailId ? 'Có thumbnail' : 'Chưa có thumbnail'}
                  </Badge>
                  <Badge variant={doc.id ? 'default' : 'secondary'}>
                    {doc.id ? 'Có PDF' : 'Chưa có PDF'}
                  </Badge>
                </div>
              </TableCell>
              <TableCell className="text-right">
                <div className="flex justify-end gap-2">
                  {doc.id && (
                    <>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleViewPDF(doc.id!)}
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        Xem
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDownloadPDF(doc.id!, index)}
                      >
                        <Download className="h-4 w-4 mr-1" />
                        Tải
                      </Button>
                    </>
                  )}
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
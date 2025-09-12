'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Download, FileText, BookOpen } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import PDFViewer from '@/components/PDFViewer';

import { getLibraryDocumentById, LibraryDetail, FileMetadata } from '@/modules/library/library.api';

export default function DocumentDetailPage() {
  const params = useParams();
  const libraryId = params.id as string;
  const documentId = params.documentId as string;
  
  const [document, setDocument] = useState<FileMetadata | null>(null);
  const [library, setLibrary] = useState<LibraryDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const libraryData = await getLibraryDocumentById(libraryId);
        const documentData = libraryData.filesMetadata.find(file => file.id === documentId);

        if (!documentData) {
          throw new Error('Không tìm thấy tài liệu');
        }

        setDocument(documentData);
        setLibrary(libraryData);
      } catch (err) {
        console.error('Error fetching document:', err);
        setError('Không thể tải tài liệu. Vui lòng thử lại sau.');
      } finally {
        setLoading(false);
      }
    };

    if (documentId && libraryId) {
      fetchData();
    }
  }, [documentId, libraryId]);

  // Helper function to get file type
  const getFileType = (): string => {
    // Since FileMetadata doesn't have fileName, assume PDF
    return 'PDF';
  };

  // Helper function to get primary file URL
  const getPrimaryFileUrl = (file: FileMetadata): string | null => {
    return file.id || null;
  };

  // Helper function to check if file is viewable
  const isViewableFile = (): boolean => {
    const fileType = getFileType().toLowerCase();
    return fileType === 'pdf' || fileType === 'image';
  };

  if (loading) {
    return (
      <div className="container mx-auto p-6">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Đang tải tài liệu...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !document || !library) {
    return (
      <div className="container mx-auto p-6">
        <div className="text-center py-12">
          <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">Không thể tải tài liệu</h3>
          <p className="text-muted-foreground mb-4">
            {error || 'Tài liệu không tồn tại hoặc đã bị xóa.'}
          </p>
          <div className="flex gap-2 justify-center">
            <Button variant="outline" asChild>
              <Link href={`/library/${libraryId}`}>
                Quay lại thư viện
              </Link>
            </Button>
            <Button asChild>
              <Link href="/library">
                Về trang chủ
              </Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const fileType = getFileType(document);
  const primaryFileUrl = getPrimaryFileUrl(document);
  const canView = isViewableFile(document);
  const fileCount = library.filesMetadata?.length || 0;

  return (
    <div className="container mx-auto p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="flex-1">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 mb-4 text-sm">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/library" className="text-muted-foreground hover:text-foreground">
                  Thư viện tài liệu
                </Link>
              </Button>
              <span className="text-muted-foreground">/</span>
              <Button variant="ghost" size="sm" asChild>
                <Link href={`/library/${libraryId}`} className="text-muted-foreground hover:text-foreground">
                  {library.title}
                </Link>
              </Button>
              <span className="text-muted-foreground">/</span>
              <span className="font-medium">Tài liệu {documentId}</span>
            </div>
            
            {/* Document Info */}
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="text-3xl">
                  {fileType === 'PDF' && '📄'}
                  {fileType === 'Word' && '📝'}
                  {fileType === 'PowerPoint' && '📊'}
                  {fileType === 'Excel' && '📈'}
                  {fileType === 'Image' && '🖼️'}
                  {!['PDF', 'Word', 'PowerPoint', 'Excel', 'Image'].includes(fileType) && '📁'}
                </div>
                <div className="flex-1">
                  <h1 className="text-3xl font-bold mb-2">{document.title}</h1>
                  {document.description && (
                    <p className="text-muted-foreground text-lg mb-3">{document.description}</p>
                  )}
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">{fileType}</Badge>
                    <Badge variant={document.visible ? "default" : "secondary"}>
                      {document.visible ? "Công khai" : "Riêng tư"}
                    </Badge>
                    {fileCount > 1 && (
                      <Badge variant="outline">
                        <FileText className="h-3 w-3 mr-1" />
                        {fileCount} tệp
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="flex gap-2">
            {primaryFileUrl && (
              <Button asChild>
                <a href={primaryFileUrl} download target="_blank" rel="noopener noreferrer">
                  <Download className="mr-2 h-4 w-4" />
                  Tải xuống
                </a>
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Document Viewer */}
      <div className="space-y-6">
        {canView && primaryFileUrl ? (
          <Card>
            <CardContent className="p-0">
              {fileType === 'PDF' && (
                <PDFViewer fileUrl={primaryFileUrl} />
              )}
              {fileType === 'Image' && (
                <div className="p-6">
                  <Image 
                    src={primaryFileUrl}
                    alt={document.title}
                    width={800}
                    height={600}
                    className="max-w-full h-auto mx-auto rounded-lg shadow-lg"
                  />
                </div>
              )}
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardContent className="p-12 text-center">
              <div className="text-6xl mb-4">
                {fileType === 'Word' && '📝'}
                {fileType === 'PowerPoint' && '📊'}
                {fileType === 'Excel' && '📈'}
                {fileType === 'Text' && '📄'}
                {!['Word', 'PowerPoint', 'Excel', 'Text'].includes(fileType) && '📁'}
              </div>
              <h3 className="text-xl font-semibold mb-2">Xem trước không khả dụng</h3>
              <p className="text-muted-foreground mb-6">
                Loại tệp {fileType} không thể xem trước trực tiếp. Vui lòng tải xuống để xem nội dung.
              </p>
              {primaryFileUrl && (
                <Button asChild size="lg">
                  <a href={primaryFileUrl} download target="_blank" rel="noopener noreferrer">
                    <Download className="mr-2 h-5 w-5" />
                    Tải xuống tệp
                  </a>
                </Button>
              )}
            </CardContent>
          </Card>
        )}

        {/* Additional Files */}
        {fileCount > 1 && (
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold mb-4">Tệp đính kèm ({fileCount - 1})</h3>
              <div className="space-y-2">
                {document.filesMetadata?.slice(1).map((file, index) => (
                  <div key={file.id || index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <FileText className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="font-medium">{file.fileName || `Tệp ${index + 2}`}</p>
                        {file.fileSize && (
                          <p className="text-sm text-muted-foreground">
                            {(file.fileSize / 1024 / 1024).toFixed(2)} MB
                          </p>
                        )}
                      </div>
                    </div>
                    {file.filePath && (
                      <Button variant="outline" size="sm" asChild>
                        <a href={file.filePath} download target="_blank" rel="noopener noreferrer">
                          <Download className="h-4 w-4" />
                        </a>
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}


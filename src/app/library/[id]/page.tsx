'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowLeft, Download } from 'lucide-react';
import Link from 'next/link';
import PDFViewer from '@/components/PDFViewer';
import { getLibraryDocumentById } from '@/modules/library/library.api';
import { LibraryDocument } from '@/modules/library/types';

export default function DocumentPage() {
  const params = useParams();
  const id = params.id as string;
  
  const [document, setDocument] = useState<LibraryDocument | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchDocument() {
      try {
        setLoading(true);
        setError(null);
        const doc = await getLibraryDocumentById(id);
        setDocument(doc);
      } catch (err) {
        console.error('Error fetching document:', err);
        setError('Không thể tải tài liệu. Vui lòng thử lại sau.');
      } finally {
        setLoading(false);
      }
    }

    if (id) {
      fetchDocument();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="container mx-auto p-6">
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
            <p className="text-muted-foreground">Đang tải tài liệu...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !document) {
    return (
      <div className="container mx-auto p-6">
        <div className="flex flex-col items-center justify-center h-96 gap-4">
          <div className="text-center">
            <p className="text-destructive text-lg mb-4">{error || 'Không tìm thấy tài liệu'}</p>
          </div>
          <Button asChild>
            <Link href="/library">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Quay lại thư viện
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Button variant="outline" size="sm" asChild className="mb-2">
            <Link href="/library">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Quay lại thư viện
            </Link>
          </Button>
          <h1 className="text-2xl font-bold">{document.title}</h1>
          {document.description && (
            <p className="text-muted-foreground mt-2">{document.description}</p>
          )}
        </div>
        
        {document.filePath && (
          <Button asChild>
            <a href={document.filePath} download target="_blank" rel="noopener noreferrer">
              <Download className="mr-2 h-4 w-4" />
              Tải xuống
            </a>
          </Button>
        )}
      </div>

      <Card>
        <CardContent className="p-0">
          {document.filePath && (
            <PDFViewer fileUrl={document.filePath} />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
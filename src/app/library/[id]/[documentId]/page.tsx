'use client';

import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getLibraryDocumentById } from '@/modules/library/library.api';
import type { ApiLibraryDetail, FileMetadata } from '@/modules/library/types';

export default function DocumentDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const documentId = params.documentId as string;
  const [document, setDocument] = useState<ApiLibraryDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Lọc metadata của document cụ thể
  const documentMetadata = document?.filesMetadata.find(
    (file: FileMetadata) => file.id === documentId
  );

  useEffect(() => {
    const fetchDocument = async () => {
      try {
        setLoading(true);
        const data = await getLibraryDocumentById(id);
        setDocument(data);
      } catch (err) {
        console.error('Error fetching document:', err);
        setError('Không thể tải tài liệu. Vui lòng thử lại sau.');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchDocument();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Đang tải tài liệu...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="text-red-500 mb-2">⚠️</div>
          <p className="text-red-600">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      
    </div>
  );
}


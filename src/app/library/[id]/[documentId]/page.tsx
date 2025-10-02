'use client';

import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getLibraryDocumentById } from '@/modules/library/library.api';
import { getMediaFile } from '@/lib/storage.api';
import PDFViewer from '@/modules/library/components/PDFViewer';
import type { ApiLibraryDetail, FileMetadata } from '@/modules/library/types';
import styles from './page.module.css';

export default function DocumentDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const documentId = params.documentId as string;
  const [document, setDocument] = useState<ApiLibraryDetail | null>(null);
  const [pdfBlob, setPdfBlob] = useState<Blob | null>(null);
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

  // Lấy PDF blob khi có documentMetadata
  useEffect(() => {
    const fetchPdfBlob = async () => {
      if (!documentMetadata) return;

      try {
        const blob = await getMediaFile(documentMetadata.id, 'pdf');
        setPdfBlob(blob);
      } catch (err) {
        console.error('Error fetching PDF blob:', err);
        setError('Không thể tải file PDF. Vui lòng thử lại sau.');
      }
    };

    fetchPdfBlob();
  }, [documentMetadata]);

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
    <div className={`${styles.container} `}>
      {pdfBlob && (
        <div className={styles.pdfContainer}>
          <PDFViewer pdfBlob={pdfBlob} />
        </div>
      )}
    </div>
  );
}


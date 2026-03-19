'use client';

export const dynamic = 'force-dynamic';

import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchLibraryById } from '@/modules/library/library.thunks';
import { getMediaFile } from '@/lib/storage.api';
import type { FileMetadata } from '@/modules/library/types';
import styles from './page.module.css';

export default function DocumentDetailPage() {
  return (<></>)
  // const params = useParams();
  // const id = params.id as string;
  // const documentId = params.documentId as string;
  // const dispatch = useAppDispatch();
  // const { currentLibrary: document, loading, error: libraryError } = useAppSelector((state) => state.library);
  // const [pdfBlob, setPdfBlob] = useState<Blob | null>(null);
  // const [error, setError] = useState<string | null>(null);

  // // Lọc metadata của document cụ thể
  // const documentMetadata = document?.filesMetadata.find(
  //   (file: FileMetadata) => file.id === documentId
  // );

  // useEffect(() => {
  //   if (id) {
  //     dispatch(fetchLibraryById(id));
  //   }
  // }, [id, dispatch]);

  // // Lấy PDF blob khi có documentMetadata
  // useEffect(() => {
  //   const fetchPdfBlob = async () => {
  //     if (!documentMetadata) return;

  //     try {
  //       setError(null);
  //       await import('@/lib/pdfSetup.client');
  //       const blob = await getMediaFile(documentMetadata.id, 'pdf');
  //       setPdfBlob(blob);
  //     } catch (err) {
  //       console.error('Error fetching PDF blob:', err);
  //       setError('Không thể tải file PDF. Vui lòng thử lại sau.');
  //     }
  //   };

  //   fetchPdfBlob();
  // }, [documentMetadata]);

  // const displayError = libraryError || error;

  // if (loading) {
  //   return (
  //     <div className="flex items-center justify-center h-96">
  //       <div className="text-center">
  //         <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
  //         <p className="text-muted-foreground">Đang tải tài liệu...</p>
  //       </div>
  //     </div>
  //   );
  // }

  // if (displayError) {
  //   return (
  //     <div className="flex items-center justify-center h-96">
  //       <div className="text-center">
  //         <div className="text-red-500 mb-2">⚠️</div>
  //         <p className="text-red-600">{displayError}</p>
  //       </div>
  //     </div>
  //   );
  // }

  // return (
  //   <div className={`${styles.container} `}>
  //     {pdfBlob && (
  //       <div className={styles.pdfContainer}>
  //         <PDFViewer 
  //           pdfBlob={pdfBlob} 
  //           fileId={documentMetadata?.id}
  //           fileName={documentMetadata?.name}
  //         />
  //       </div>
  //     )}
  //   </div>
  // );
}


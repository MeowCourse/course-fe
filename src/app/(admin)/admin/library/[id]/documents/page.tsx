'use client';

// import { useParams } from 'next/navigation';
// import { useEffect, useState, useCallback } from 'react';
// import { getLibraryDocumentById } from '@/modules/library/library.api';
// import type { ApiLibraryDetail } from '@/modules/library/types';
// import { DocumentsTable } from '@/modules/admin/library/components/DocumentsTable';
// import { AddDocumentDialog } from '@/modules/admin/library/components/AddDocumentDialog';
// import { toast } from 'sonner';

export default function LibraryDocumentsPage() {
  // const params = useParams();
  // const libraryId = params.id as string;
  // const [library, setLibrary] = useState<ApiLibraryDetail | null>(null);
  // const [loading, setLoading] = useState(true);

  // const loadLibrary = useCallback(async () => {
  //   try {
  //     setLoading(true);
  //     console.log('Loading library with ID:', libraryId);
  //     const data = await getLibraryDocumentById(libraryId);
  //     console.log('Loaded library data:', data);
  //     setLibrary(data);
  //   } catch (error) {
  //     console.error('Error loading library:', error);
  //     toast.error('Không thể tải thông tin thư viện');
  //   } finally {
  //     setLoading(false);
  //   }
  // }, [libraryId]);

  // useEffect(() => {
  //   loadLibrary();
  // }, [loadLibrary]);

  // const handleDocumentAdded = () => {
  //   loadLibrary(); // Reload to show new document
  // };

  // if (loading) {
  //   return (
  //     <div className="flex items-center justify-center min-h-[400px]">
  //       <div className="text-center">
  //         <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto mb-4"></div>
  //         <p>Đang tải...</p>
  //       </div>
  //     </div>
  //   );
  // }

  // if (!library) {
  //   return (
  //     <div className="text-center py-8">
  //        <AddDocumentDialog 
  //         libraryId={libraryId} 
  //         onSuccess={handleDocumentAdded}
  //       />
  //       <p className="text-gray-500">Không tìm thấy thư viện</p>
  //     </div>
  //   );
  // }

  // return (
  //   <div className="container mx-auto p-6">
  //     <div className="mb-6 flex items-center justify-between">
  //       <div>
  //         <h1 className="text-2xl font-bold mb-2">{library.title}</h1>
  //       </div>
  //       <AddDocumentDialog 
  //         libraryId={libraryId} 
  //         onSuccess={handleDocumentAdded}
  //       />
  //     </div>

  //     <DocumentsTable 
  //       documents={library.filesMetadata || []} 
  //     />
  //   </div>
  // );
}
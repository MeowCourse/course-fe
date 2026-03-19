"use client";

export const dynamic = 'force-dynamic';

import { useEffect, useCallback, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchLibraryById } from '@/modules/library/library.thunks';
import { getMediaFile } from '@/lib/storage.api';
import { isAdmin } from '@/lib/auth-utils';
import { AddDocumentDialog } from '@/modules/admin/library/components/AddDocumentDialog';
import { LibraryDocumentGrid } from '@/modules/library/components/LibraryDocumentGrid';
// import { useRouter } from 'next/navigation';

export default function LibraryDetailPage() {
  return (<></>)
  // const router = useRouter();
  // const dispatch = useAppDispatch();
  // const { currentLibrary: library, loading, error } = useAppSelector((state) => state.library);
  // const [id, setId] = useState<string | null>(null);
  // const [imageUrls, setImageUrls] = useState<Record<string, string>>({});

  // useEffect(() => {
  //   const pathParts = window.location.pathname.split('/');
  //   const docId = pathParts.pop() || null;
  //   setId(docId);
  // }, []);

  // const fetchLibraryData = useCallback(() => {
  //   if (!id) return;
  //   dispatch(fetchLibraryById(id));
  // }, [id, dispatch]);

  // useEffect(() => {
  //   if (id) {
  //     fetchLibraryData();
  //   }
  // }, [id, fetchLibraryData]);
  
  // // useEffect để tìm nạp hình ảnh cho các file
  // useEffect(() => {
  //   const fetchImages = async () => {
  //     if (!library?.filesMetadata) return;

  //     // Ensure pdfjs worker is set on client
  //     await import('@/lib/pdfSetup.client');

  //     const newImageUrls: Record<string, string> = {};
      
  //     for (const file of library.filesMetadata) {
  //       if (file.thumbnailId && !imageUrls[file.thumbnailId]) {
  //         try {
  //           const blob = await getMediaFile(file.thumbnailId, 'image');
  //           const url = URL.createObjectURL(blob);
  //           newImageUrls[file.thumbnailId] = url;
  //         } catch (error) {
  //           console.error('Error fetching image:', error);
  //           newImageUrls[file.thumbnailId] = 'error';
  //         }
  //       } else if (!file.thumbnailId && file.mimeType === 'application/pdf' && !imageUrls[file.id]) {
  //         // Render PDF thumbnail if no thumbnailId exists
  //         try {
  //           const { renderPdfToBlob } = await import('@/lib/pdf-render');
  //           const pdfBlob = await getMediaFile(file.id, 'pdf');
  //           const pdfFile = new File([pdfBlob], file.name || 'temp.pdf', { type: 'application/pdf' });
  //           const thumbnailBlob = await renderPdfToBlob(pdfFile, 1, { width: 300, height: 200 });
  //           const url = URL.createObjectURL(thumbnailBlob);
  //           newImageUrls[file.id] = url;
  //         } catch (error) {
  //           console.error('Error rendering PDF thumbnail:', error);
  //           newImageUrls[file.id] = 'error';
  //         }
  //       }
  //     }
      
  //     if (Object.keys(newImageUrls).length > 0) {
  //       setImageUrls(prev => ({ ...prev, ...newImageUrls }));
  //     }
  //   };

  //   fetchImages();

  //   // Hàm dọn dẹp
  //   return () => {
  //     Object.values(imageUrls).forEach(url => {
  //       if (url.startsWith('blob:')) {
  //         URL.revokeObjectURL(url);
  //       }
  //     });
  //   };
  // }, [library?.filesMetadata, imageUrls]);


  // if (loading) {
  //   return (
  //     <div className="container mx-auto p-6">
  //       <div className="flex items-center justify-center h-96">
  //         <div className="text-center">
  //           <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
  //           <p className="text-muted-foreground">Đang tải thư viện...</p>
  //         </div>
  //       </div>
  //     </div>
  //   );
  // }

  // if (error || !library) {
  //   return (
  //     <div className="container mx-auto p-6">
  //       <div className="flex flex-col items-center justify-center h-96 gap-4">
  //         <div className="text-center">
  //           <p className="text-destructive text-lg mb-4">{error || 'Không tìm thấy thư viện'}</p>
  //         </div>
  //         <Button asChild>
  //           <Link href="/library">
  //             <ArrowLeft className="mr-2 h-4 w-4" />
  //             Quay lại danh sách
  //           </Link>
  //         </Button>
  //       </div>
  //     </div>
  //   );
  // }

  // return (
  //   <div className="container mx-auto p-6">
  //     <div className="mb-8">
  //       <div className="flex items-center gap-2 mb-4">
  //           <Button variant="outline" size="sm" asChild>
  //             <Link href="/library">
  //               <ArrowLeft className="mr-2 h-4 w-4" />
  //               Thư viện tài liệu
  //             </Link>
  //           </Button>
  //       </div>
  //       <div className="flex items-center justify-between">
  //         <div>
  //           <h1 className="text-3xl font-bold mb-2">{library.title}</h1>
  //           <Badge variant={library.visible ? "default" : "secondary"} className="text-xs">
  //             {library.visible ? "Công khai" : "Riêng tư"}
  //           </Badge>
  //         </div>
  //         {isAdmin() && (
  //           <AddDocumentDialog 
  //             libraryId={library.id} 
  //             onSuccess={() => fetchLibraryData()}
  //           />
  //         )}
  //       </div>
  //     </div>

  //     <LibraryDocumentGrid
  //       libraryId={library.id}
  //       filesMetadata={library.filesMetadata}
  //       imageUrls={imageUrls}
  //     />
  //   </div>
  // );
}
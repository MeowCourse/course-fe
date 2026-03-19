
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Plus, FileText, X } from 'lucide-react';
import { toast } from 'sonner';
import { uploadFile } from '@/lib/storage.api';
// import { renderPdfToBlob } from '@/lib/pdf-render';
import { adminAddMedia, adminUploadMedia } from '../library.thunks';
import { useAppDispatch } from '@/store/hooks';
import type { AddMediaToLibrary, UploadMediaToLibrary } from '../schema';
import { ThumbnailUploader } from '@/components/ThumbnailUploader';

interface AddDocumentDialogProps {
  libraryId: string;
  onSuccess?: () => void;
}

export function AddDocumentDialog({ libraryId, onSuccess }: AddDocumentDialogProps) {
  const dispatch = useAppDispatch();
  const [open, setOpen] = useState(false);
  const [thumbnailBlob, setThumbnailBlob] = useState<Blob | null>(null);
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [isUploadingPdf, setIsUploadingPdf] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handlePdfChange = async (file: File | undefined) => {
    // if (!file) return;

    // // Validate file type
    // if (file.type !== 'application/pdf') {
    //   toast.error('Vui lòng chọn file PDF hợp lệ');
    //   return;
    // }

    // // Validate file size (10MB)
    // if (file.size > 10 * 1024 * 1024) {
    //   toast.error('Kích thước file PDF không được vượt quá 10MB');
    //   return;
    // }

    // setPdfFile(file);

    // try {
    //   // Render first page as thumbnail
    //   const thumbnailBlob = await renderPdfToBlob(file, 1, { width: 300, height: 400 });
    //   setThumbnailBlob(thumbnailBlob);
    // } catch (error) {
    //   console.error('Error rendering PDF thumbnail:', error);
    //   toast.error('Không thể tạo thumbnail từ PDF');
    // }
  };

  const removePdf = () => {
    // setPdfFile(null);
    // // Reset thumbnail when PDF is removed (since it was auto-generated)
    // setThumbnailBlob(null);
  };

  const handleSubmit = async () => {
    // if (!thumbnailBlob || !pdfFile || !title.trim()) {
    //   toast.error('Vui lòng điền đầy đủ thông tin');
    //   return;
    // }

    // try {
    //   setIsSubmitting(true);
      
    //   // Upload thumbnail
    //   const thumbnailResponse = await uploadFile(thumbnailBlob as File);
    //   const thumbnailId = thumbnailResponse.objectKey;
      
    //   // Upload PDF
    //   setIsUploadingPdf(true);
    //   const pdfResponse = await uploadFile(pdfFile);
    //   const fileId = pdfResponse.objectKey;
    //   setIsUploadingPdf(false);
      
    //   // Upload media to library with the PDF file
    //   const uploadPayload: UploadMediaToLibrary = {
    //     id: libraryId,
    //     file: pdfFile,
    //   };
    //   await dispatch(adminUploadMedia(uploadPayload)).unwrap();
      
    //   toast.success('Tài liệu đã được thêm thành công');
      
    //   // Reset form
    //   setThumbnailBlob(null);
    //   setPdfFile(null);
    //   setTitle('');
    //   setDescription('');
    //   setOpen(false);

    //   // Add media metadata
    //   const addMediaPayload: AddMediaToLibrary = {
    //     id: libraryId,
    //     fileId: fileId,
    //     thumbnailId: thumbnailId,
    //     title: title.trim(),
    //     description: description.trim() || undefined,
    //   };
    //   await dispatch(adminAddMedia(addMediaPayload)).unwrap();
      
    //   // Call success callback
    //   onSuccess?.();
    // } catch (error) {
    //   console.error('Error adding document:', error);
    //   toast.error('Không thể thêm tài liệu');
    // } finally {
    //   setIsSubmitting(false);
    //   setIsUploadingPdf(false);
    // }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Thêm tài liệu
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Thêm tài liệu mới</DialogTitle>
          <DialogDescription>
            Chọn file PDF để tự động tạo thumbnail từ trang đầu, hoặc upload thumbnail tùy chỉnh
          </DialogDescription>
        </DialogHeader>
        
        <div className="grid gap-6 py-4">
          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="title">Tiêu đề *</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Nhập tiêu đề tài liệu"
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Mô tả</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setDescription(e.target.value)}
              placeholder="Nhập mô tả tài liệu (tùy chọn)"
              rows={3}
            />
          </div>

          {/* Thumbnail Upload */}
          <ThumbnailUploader
            previewBlob={thumbnailBlob}
            onChangeBlob={(blob) => {
              if (blob) {
                // Validate file type
                if (!blob.type.startsWith('image/')) {
                  toast.error('Vui lòng chọn file ảnh hợp lệ');
                  return;
                }

                // Validate file size (5MB)
                if (blob.size > 5 * 1024 * 1024) {
                  toast.error('Kích thước file không được vượt quá 5MB');
                  return;
                }
              }
              setThumbnailBlob(blob || null);
            }}
            upload={false}
            disabled={isSubmitting}
            inputId="thumbnail-input"
          />

          {/* PDF Upload */}
          <div className="space-y-2">
            <Label>File PDF *</Label>
            {!pdfFile ? (
              <div className="flex items-center justify-center w-full">
                <label
                  htmlFor="pdf-input"
                  className={`flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 ${
                    isUploadingPdf ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                >
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <FileText className="w-8 h-8 mb-4 text-gray-500" />
                    <p className="mb-2 text-sm text-gray-500">
                      <span className="font-semibold">
                        {isUploadingPdf ? 'Đang upload...' : 'Click để upload'}
                      </span>{' '}
                      file PDF
                    </p>
                    <p className="text-xs text-gray-500">PDF (MAX. 10MB)</p>
                  </div>
                </label>
                <Input
                  id="pdf-input"
                  type="file"
                  className="hidden"
                  accept=".pdf"
                  disabled={isUploadingPdf}
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    handlePdfChange(file);
                    e.currentTarget.value = '';
                  }}
                />
              </div>
            ) : (
              <div className="relative">
                <div className="w-full p-4 border rounded-lg bg-gray-50 flex items-center gap-3">
                  <FileText className="h-8 w-8 text-gray-500" />
                  <div className="flex-1">
                    <p className="font-medium text-sm">{pdfFile.name}</p>
                    <p className="text-xs text-gray-500">
                      {(pdfFile.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="destructive"
                    size="sm"
                    onClick={removePdf}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Hủy
          </Button>
          <Button 
            onClick={handleSubmit}
            disabled={isSubmitting || !thumbnailBlob || !pdfFile || !title.trim()}
          >
            {isSubmitting ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Đang thêm...
              </>
            ) : (
              'Thêm tài liệu'
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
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
import { Plus, Upload, FileText, X } from 'lucide-react';
import { toast } from 'sonner';
import { uploadFile } from '@/lib/storage.api';
import { adminAddMedia, adminUploadMedia } from '../library.thunks';
import { useAppDispatch } from '@/store/hooks';
import type { AddMediaToLibrary, UploadMediaToLibrary } from '../schema';
import Image from 'next/image';

interface AddDocumentDialogProps {
  libraryId: string;
  onSuccess?: () => void;
}

export function AddDocumentDialog({ libraryId, onSuccess }: AddDocumentDialogProps) {
  const dispatch = useAppDispatch();
  const [open, setOpen] = useState(false);
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [thumbnailPreview, setThumbnailPreview] = useState<string | null>(null);
  const [isUploadingThumbnail, setIsUploadingThumbnail] = useState(false);
  const [isUploadingPdf, setIsUploadingPdf] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleThumbnailChange = async (file: File | undefined) => {
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast.error('Vui lòng chọn file ảnh hợp lệ');
      return;
    }

    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Kích thước file không được vượt quá 5MB');
      return;
    }

    setThumbnailFile(file);
    
    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setThumbnailPreview(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handlePdfChange = (file: File | undefined) => {
    if (!file) return;

    // Validate file type
    if (file.type !== 'application/pdf') {
      toast.error('Vui lòng chọn file PDF hợp lệ');
      return;
    }

    // Validate file size (10MB)
    if (file.size > 10 * 1024 * 1024) {
      toast.error('Kích thước file PDF không được vượt quá 10MB');
      return;
    }

    setPdfFile(file);
  };

  const removeThumbnail = () => {
    setThumbnailFile(null);
    setThumbnailPreview(null);
  };

  const removePdf = () => {
    setPdfFile(null);
  };

  const handleSubmit = async () => {
    if (!thumbnailFile || !pdfFile || !title.trim()) {
      toast.error('Vui lòng điền đầy đủ thông tin');
      return;
    }

    try {
      setIsSubmitting(true);
      
      // Upload thumbnail
      setIsUploadingThumbnail(true);
      const thumbnailResponse = await uploadFile(thumbnailFile);
      const thumbnailId = thumbnailResponse.objectKey;
      setIsUploadingThumbnail(false);
      
      // Upload PDF
      setIsUploadingPdf(true);
      const pdfResponse = await uploadFile(pdfFile);
      const fileId = pdfResponse.objectKey;
      setIsUploadingPdf(false);
      
      // Upload media to library with the PDF file
      const uploadPayload: UploadMediaToLibrary = {
        id: libraryId,
        file: pdfFile,
      };
      await dispatch(adminUploadMedia(uploadPayload)).unwrap();
      
      toast.success('Tài liệu đã được thêm thành công');
      
      // Reset form
      setThumbnailFile(null);
      setPdfFile(null);
      setThumbnailPreview(null);
      setTitle('');
      setDescription('');
      setOpen(false);

      // Add media metadata
      const addMediaPayload: AddMediaToLibrary = {
        id: libraryId,
        fileId: fileId,
        thumbnailId: thumbnailId,
        title: title.trim(),
        description: description.trim() || undefined,
      };
      await dispatch(adminAddMedia(addMediaPayload)).unwrap();
      
      // Call success callback
      onSuccess?.();
    } catch (error) {
      console.error('Error adding document:', error);
      toast.error('Không thể thêm tài liệu');
    } finally {
      setIsSubmitting(false);
      setIsUploadingThumbnail(false);
      setIsUploadingPdf(false);
    }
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
            Tải lên thumbnail và file PDF cho tài liệu mới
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
          <div className="space-y-2">
            <Label>Thumbnail *</Label>
            {!thumbnailPreview ? (
              <div className="flex items-center justify-center w-full">
                <label
                  htmlFor="thumbnail-input"
                  className={`flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 ${
                    isUploadingThumbnail ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                >
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <Upload className="w-8 h-8 mb-4 text-gray-500" />
                    <p className="mb-2 text-sm text-gray-500">
                      <span className="font-semibold">
                        {isUploadingThumbnail ? 'Đang upload...' : 'Click để upload'}
                      </span>{' '}
                      thumbnail
                    </p>
                    <p className="text-xs text-gray-500">PNG, JPG (MAX. 5MB)</p>
                  </div>
                </label>
                <Input
                  id="thumbnail-input"
                  type="file"
                  className="hidden"
                  accept="image/*"
                  disabled={isUploadingThumbnail}
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    handleThumbnailChange(file);
                    e.currentTarget.value = '';
                  }}
                />
              </div>
            ) : (
              <div className="relative">
                <div className="w-full h-32 relative rounded-lg overflow-hidden border">
                  <Image
                    src={thumbnailPreview}
                    alt="Thumbnail preview"
                    fill
                    className="object-cover"
                  />
                </div>
                <Button
                  type="button"
                  variant="destructive"
                  size="sm"
                  className="absolute top-2 right-2"
                  onClick={removeThumbnail}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>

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
            disabled={isSubmitting || !thumbnailFile || !pdfFile || !title.trim()}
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
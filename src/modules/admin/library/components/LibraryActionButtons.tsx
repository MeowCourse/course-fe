'use client';

import { useState } from 'react';
import { Eye, Upload, Trash2, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { deleteLibraryEntry, uploadMediaToLibrary, LibraryEntry } from '../library.api';
import { toast } from 'sonner';

interface LibraryActionButtonsProps {
  entry: LibraryEntry;
  onUpdate?: () => void;
  onDelete?: () => void;
}

export function LibraryActionButtons({ entry, onUpdate, onDelete }: LibraryActionButtonsProps) {
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [uploadType, setUploadType] = useState<'thumbnail' | 'pdf'>('thumbnail');

  const handleView = () => {
    // Giả định rằng có thể không có thuộc tính filePath trong LibraryEntry
    // Nên chúng ta sẽ kiểm tra một cách an toàn
    toast.error('Chức năng xem trước chưa được hỗ trợ');
  };

  const handleDelete = async () => {
    try {
      setIsDeleting(true);
      await deleteLibraryEntry(entry.id);
      toast.success('Xóa thư viện thành công!');
      setDeleteDialogOpen(false);
      onDelete?.();
    } catch (error) {
      toast.error('Có lỗi xảy ra khi xóa thư viện');
      console.error('Error deleting library:', error);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleUpload = async () => {
    if (!uploadFile) {
      toast.error('Vui lòng chọn file để upload');
      return;
    }

    try {
      setIsUploading(true);
      await uploadMediaToLibrary({
        id: entry.id,
        file: uploadFile,
      });
      toast.success(`Upload ${uploadType === 'thumbnail' ? 'thumbnail' : 'PDF'} thành công!`);
      setUploadDialogOpen(false);
      setUploadFile(null);
      onUpdate?.();
    } catch (error) {
      toast.error('Có lỗi xảy ra khi upload file');
      console.error('Error uploading file:', error);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <>
      <div className="flex items-center justify-end space-x-2">
        {/* View Button */}
        <Button 
          size="sm" 
          variant="outline"
          onClick={handleView}
          disabled={true} // Tạm thời disable nút này vì chức năng chưa được hỗ trợ
          title="Xem PDF"
        >
          <Eye className="h-4 w-4" />
        </Button>

        {/* Upload Button with Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button size="sm" variant="outline" title="Upload file">
              <Upload className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem 
              onClick={() => {
                setUploadType('thumbnail');
                setUploadDialogOpen(true);
              }}
            >
              <Plus className="mr-2 h-4 w-4" />
              Upload Thumbnail
            </DropdownMenuItem>
            <DropdownMenuItem 
              onClick={() => {
                setUploadType('pdf');
                setUploadDialogOpen(true);
              }}
            >
              <Plus className="mr-2 h-4 w-4" />
              Upload PDF
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Delete Button */}
        <Button 
          size="sm" 
          variant="outline" 
          className="text-destructive hover:text-destructive"
          onClick={() => setDeleteDialogOpen(true)}
          title="Xóa thư viện"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Xác nhận xóa</DialogTitle>
            <DialogDescription>
              Bạn có chắc chắn muốn xóa thư viện &quot;{entry.title}&quot;? 
              Hành động này không thể hoàn tác.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDeleteDialogOpen(false)}
              disabled={isDeleting}
            >
              Hủy
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={isDeleting}
            >
              {isDeleting ? 'Đang xóa...' : 'Xóa'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Upload Dialog */}
      <Dialog open={uploadDialogOpen} onOpenChange={setUploadDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              Upload {uploadType === 'thumbnail' ? 'Thumbnail' : 'PDF'}
            </DialogTitle>
            <DialogDescription>
              Chọn file {uploadType === 'thumbnail' ? 'hình ảnh' : 'PDF'} để upload cho &quot;{entry.title}&quot;
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="upload-file">
                File {uploadType === 'thumbnail' ? 'Thumbnail' : 'PDF'}
              </Label>
              <Input
                id="upload-file"
                type="file"
                accept={uploadType === 'thumbnail' ? 'image/*' : '.pdf'}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  setUploadFile(file || null);
                }}
              />
              {uploadFile && (
                <p className="text-sm text-gray-600">
                  Đã chọn: {uploadFile.name}
                </p>
              )}
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setUploadDialogOpen(false);
                setUploadFile(null);
              }}
              disabled={isUploading}
            >
              Hủy
            </Button>
            <Button
              onClick={handleUpload}
              disabled={isUploading || !uploadFile}
            >
              {isUploading ? 'Đang upload...' : 'Upload'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
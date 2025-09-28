'use client';

import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { deleteLibraryEntry } from '../library.api';
import type { LibraryEntry } from '../library.types';
import { toast } from 'sonner';

interface LibraryActionButtonsProps {
  entry: LibraryEntry;
  onUpdate?: () => void;
  onDelete?: () => void;
}

export function LibraryActionButtons({ entry, onUpdate, onDelete }: LibraryActionButtonsProps) {
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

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

  return (
    <>
      <div className="flex items-center justify-end space-x-2">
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
    </>
  );
}
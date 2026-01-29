import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Trash2 } from "lucide-react";

export interface ConfirmDeleteCourseDialogProps {
  courseId: string;
  courseTitle?: string;
  /** gọi khi user confirm, trả về Promise */
  onConfirm: (courseId: string) => Promise<void>;
  isDeleting?: boolean;
  /** optional custom trigger element */
  trigger?: React.ReactNode;
}

export function ConfirmDeleteCourseDialog({
  courseId,
  courseTitle,
  onConfirm,
  isDeleting = false,
  trigger,
}: ConfirmDeleteCourseDialogProps) {
  const [open, setOpen] = useState(false);

  const handleConfirm = async () => {
    try {
      await onConfirm(courseId);
    } finally {
      setOpen(false);
    }
  };

  return (
    <>
      {/* trigger */}
      {trigger ? (
        <span onClick={() => setOpen(true)} className="inline-block">
          {trigger}
        </span>
      ) : (
        <Button variant="destructive" onClick={() => setOpen(true)} disabled={isDeleting}>
          <Trash2 className="mr-2" /> Xóa
        </Button>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Xác nhận xóa khóa học</DialogTitle>
          </DialogHeader>

          <p className="text-sm text-muted-foreground my-4">
            Bạn có chắc muốn xóa khóa học <strong>{courseTitle ?? courseId}</strong>? Hành động này không thể hoàn tác.
          </p>

          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)} disabled={isDeleting}>
              Hủy
            </Button>
            <Button variant="destructive" onClick={handleConfirm} disabled={isDeleting}>
              <Trash2 className="mr-2" /> {isDeleting ? "Đang xóa..." : "Xóa"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

export default ConfirmDeleteCourseDialog;

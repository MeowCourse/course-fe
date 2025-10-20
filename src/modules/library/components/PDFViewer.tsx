import React, { useEffect, useRef, useState } from "react";
import { Document, Page } from "react-pdf";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { downloadPDFFile } from "@/lib/storage.api";
import { toast } from "sonner";

interface PDFViewerProps {
  pdfBlob: Blob;
  fileId?: string;
  fileName?: string;
}

const PDFViewer: React.FC<PDFViewerProps> = ({ pdfBlob, fileId, fileName }) => {
  const [numPages, setNumPages] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Kiểm tra và cập nhật trạng thái loading khi pdfBlob thay đổi
  useEffect(() => {
    if (pdfBlob) {
      setLoading(false);
      setError(null);
    }
  }, [pdfBlob]);

  // Xử lý khi tài liệu PDF tải thành công
  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
    setLoading(false);
    setError(null);
  };

  // Xử lý khi có lỗi tải tài liệu PDF
  const onDocumentLoadError = (error: Error) => {
    console.error("Error loading PDF:", error);
    setError("Không thể tải PDF. Vui lòng thử lại.");
    setLoading(false);
  };

  // Xử lý tải xuống tài liệu
  const handleDownload = async () => {
    if (!fileId) {
      toast.error('Không thể tải file này');
      return;
    }

    try {
      await downloadPDFFile(fileId, fileName);
      toast.success('Tài liệu đã được tải xuống');
    } catch (error) {
      toast.error('Không thể tải tài liệu');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center w-full h-full">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Đang tải PDF...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center w-full h-full">
        <div className="text-center">
          <div className="text-red-500 mb-2">⚠️</div>
          <p className="text-red-600">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pdf-viewer w-full h-full flex flex-col">
      {/* Page navigation - input only */}
      <div className="mb-4 flex items-center justify-center flex-shrink-0">
        <div className="flex items-center space-x-4">
          {fileId && (
            <Button onClick={handleDownload} variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Tải xuống
            </Button>
          )}
        </div>
      </div>

      <div className="border rounded overflow-auto flex-1 flex justify-center" ref={containerRef}>
        {pdfBlob && (
          <Document
            file={pdfBlob}
            onLoadSuccess={onDocumentLoadSuccess}
            onLoadError={onDocumentLoadError}
            loading=""
            error=""
            className="h-full flex flex-col items-center space-y-4 p-4"
          >
            {Array.from({ length: numPages || 0 }, (_, index) => (
              <div key={`page_${index + 1}`} data-page-number={index + 1}>
                <Page
                  pageNumber={index + 1}
                  scale={1}
                  renderTextLayer={false}
                  renderAnnotationLayer={false}
                  className="shadow-lg border rounded"
                />
              </div>
            ))}
          </Document>
        )}
      </div>
    </div>
  );
};

export default PDFViewer;

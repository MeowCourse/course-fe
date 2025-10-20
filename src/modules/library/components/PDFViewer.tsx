import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Document, Page } from "react-pdf";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Download, ZoomIn, ZoomOut } from "lucide-react";
import { downloadPDFFile } from "@/lib/storage.api";
import { toast } from "sonner";

interface PDFViewerProps {
  pdfBlob: Blob;
  fileId?: string;
  fileName?: string;
}

const PDFViewer: React.FC<PDFViewerProps> = ({ pdfBlob, fileId, fileName }) => {
  const [numPages, setNumPages] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [inputPage, setInputPage] = useState("1");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [scale, setScale] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);
  const zoomTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Kiểm tra và cập nhật trạng thái loading khi pdfBlob thay đổi
  useEffect(() => {
    if (pdfBlob) {
      setLoading(false);
      setError(null);
    }
  }, [pdfBlob]);

  // Dọn dẹp timeout zoom khi component unmount
  useEffect(() => {
    return () => {
      if (zoomTimeoutRef.current) clearTimeout(zoomTimeoutRef.current);
    };
  }, []);

  // Cuộn đến trang hiện tại khi currentPage thay đổi
  useEffect(() => {
    if (currentPage && containerRef.current) {
      const pageElement = containerRef.current.querySelector(`[data-page-number="${currentPage}"]`);
      if (pageElement) {
        pageElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [currentPage]);

  // Cập nhật inputPage khi currentPage thay đổi
  useEffect(() => {
    setInputPage(currentPage.toString());
  }, [currentPage]);

  // Sử dụng Intersection Observer để phát hiện trang đang hiển thị trong viewport
  useEffect(() => {
    if (containerRef.current && numPages) {
      console.log('Setting up Intersection Observer for container:', containerRef.current);
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const pageNumber = parseInt(entry.target.getAttribute('data-page-number') || '1');
              console.log('Page in view:', pageNumber);
              setCurrentPage(pageNumber);
            }
          });
        },
        { root: containerRef.current, threshold: 0.5 }
      );

      const pages = containerRef.current.querySelectorAll('[data-page-number]');
      pages.forEach((page) => observer.observe(page));

      return () => observer.disconnect();
    }
  }, [numPages]);

  // Xử lý khi tài liệu PDF tải thành công
  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
    setLoading(false);
    setError(null);
    // Reset to first page when document loads
    setCurrentPage(1);
    setInputPage("1");
  };

  // Xử lý khi có lỗi tải tài liệu PDF
  const onDocumentLoadError = (error: Error) => {
    console.error("Error loading PDF:", error);
    setError("Không thể tải PDF. Vui lòng thử lại.");
    setLoading(false);
  };

  // Chuyển đến trang cụ thể
  const goToPage = (pageNumber: number) => {
    if (pageNumber >= 1 && numPages && pageNumber <= numPages) {
      setCurrentPage(pageNumber);
      setInputPage(pageNumber.toString());
    }
  };

  // Xử lý thay đổi giá trị input trang
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputPage(e.target.value);
  };

  // Xử lý khi nhấn nút chuyển trang
  const handleGoToPage = () => {
    const page = parseInt(inputPage);
    if (!isNaN(page)) {
      goToPage(page);
    }
  };

  // Xử lý khi nhấn Enter trong input
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleGoToPage();
    }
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

  // Xử lý phóng to tài liệu
  const handleZoomIn = () => {
    if (zoomTimeoutRef.current) clearTimeout(zoomTimeoutRef.current);
    zoomTimeoutRef.current = setTimeout(() => {
      setScale(prev => Math.min(prev + 0.1, 1.5));
    }, 200);
  };

  // Xử lý thu nhỏ tài liệu
  const handleZoomOut = () => {
    if (zoomTimeoutRef.current) clearTimeout(zoomTimeoutRef.current);
    zoomTimeoutRef.current = setTimeout(() => {
      setScale(prev => Math.max(prev - 0.1, 0.5));
    }, 200);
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
          <div className="flex items-center space-x-2">
            <span className="text-sm">Trang</span>
            <Input
              type="number"
              min="1"
              max={numPages || 1}
              value={inputPage}
              onChange={handleInputChange}
              onKeyPress={handleKeyPress}
              className="w-16 text-center [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [-moz-appearance:textfield]"
              placeholder="1"
            />
            <span className="text-sm">/ {numPages}</span>
          </div>
          <Button onClick={handleZoomOut} variant="outline" size="sm">
            <ZoomOut className="h-4 w-4" />
          </Button>
          <Button onClick={handleZoomIn} variant="outline" size="sm">
            <ZoomIn className="h-4 w-4" />
          </Button>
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
                  scale={scale}
                  renderTextLayer={false}
                  renderAnnotationLayer={false}
                  className={`shadow-lg border rounded ${
                    index + 1 === currentPage ? 'ring-2 ring-blue-500' : ''
                  }`}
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

"use client";

import React, { useEffect, useRef, useState } from "react";
import { Document, Page } from "react-pdf";
import { Input } from "@/components/ui/input";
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
  const [currentPage, setCurrentPage] = useState(1);
  const [inputPage, setInputPage] = useState("1");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const pageRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Ensure pdf.js worker is configured on client
  useEffect(() => {
    // import('@/lib/pdfSetup.client').catch((err) => {
    //   console.warn('Failed to init pdf worker', err);
    // });
  }, []);

  // Kiểm tra và cập nhật trạng thái loading khi pdfBlob thay đổi
  useEffect(() => {
    // if (pdfBlob) {
    //   setLoading(false);
    //   setError(null);
    // }
  }, [pdfBlob]);

  // Sử dụng Intersection Observer để phát hiện trang đang hiển thị trong viewport
  useEffect(() => {
    // if (containerRef.current && numPages) {
    //   const observer = new IntersectionObserver(
    //     (entries) => {
    //       entries.forEach((entry) => {
    //         if (entry.isIntersecting) {
    //           const pageNumber = parseInt(entry.target.getAttribute('data-page-number') || '1');
    //           setCurrentPage(pageNumber);
    //         }
    //       });
    //     },
    //     { root: containerRef.current, threshold: 0.5 }
    //   );

    //   const pages = pageRefs.current.filter(ref => ref !== null);
    //   pages.forEach((page) => observer.observe(page));

    //   return () => observer.disconnect();
    // }
  }, [numPages]);

  // Cập nhật inputPage khi currentPage thay đổi
  useEffect(() => {
    // setInputPage(currentPage.toString());
  }, [currentPage]);

  // Xử lý khi tài liệu PDF tải thành công
  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    // setNumPages(numPages);
    // setLoading(false);
    // setError(null);
    // setCurrentPage(1);
    // setInputPage("1");
  };

  // Xử lý khi có lỗi tải tài liệu PDF
  const onDocumentLoadError = (error: Error) => {
    // console.error("Error loading PDF:", error);
    // setError("Không thể tải PDF. Vui lòng thử lại.");
    // setLoading(false);
  };

  // Xử lý tải xuống tài liệu
  const handleDownload = async () => {
    // if (!fileId) {
    //   toast.error('Không thể tải file này');
    //   return;
    // }

    // try {
    //   await downloadPDFFile(fileId, fileName);
    //   toast.success('Tài liệu đã được tải xuống');
    // } catch {
    //   toast.error('Không thể tải tài liệu');
    // }
  };

  // Xử lý thay đổi giá trị input trang
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // setInputPage(e.target.value);
  };

  // Xử lý khi nhấn Enter trong input
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // if (e.key === 'Enter') {
    //   const page = parseInt(inputPage);
    //   if (!isNaN(page) && page >= 1 && numPages && page <= numPages) {
    //     setCurrentPage(page);
    //     const pageElement = pageRefs.current[page - 1];
    //     if (pageElement) {
    //       pageElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    //     }
    //   }
    // }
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
      <div className="m-2 flex items-center justify-between flex-shrink-0 px-16">
        <div className="flex-1 flex justify-center">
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
        </div>
        {fileId && (
          <Button onClick={handleDownload} variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Tải xuống
          </Button>
        )}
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
              <div key={`page_${index + 1}`} data-page-number={index + 1} ref={(el) => { pageRefs.current[index] = el; }}>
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

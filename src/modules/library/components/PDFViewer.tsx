import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

interface PDFViewerProps {
  pdfBlob: Blob;
}

const PDFViewer: React.FC<PDFViewerProps> = ({ pdfBlob }) => {
  const [numPages, setNumPages] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [inputPage, setInputPage] = useState("1");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [scale, setScale] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadPDF = async () => {
      try {
        setLoading(true);
        setError(null);

        const url = URL.createObjectURL(pdfBlob);
        setPdfUrl(url);
        setLoading(false);
      } catch (err) {
        console.error("Error loading PDF:", err);
        setError("Không thể tải PDF. Vui lòng thử lại.");
        setLoading(false);
      }
    };

    if (pdfBlob) {
      loadPDF();
    }

    return () => {
      if (pdfUrl) {
        URL.revokeObjectURL(pdfUrl);
      }
    };
  }, [pdfBlob]);

  // Fix sau
  useLayoutEffect(() => {
    console.log("Calculating scale based on container width");
    const calculateScale = () => {
      if (containerRef.current) {
        const containerWidth = containerRef.current.offsetWidth;
        // Base scale calculation: aim for 800px width PDF to fit container
        const baseScale = Math.min(containerWidth / 800, 1.5);
        setScale(Math.max(baseScale, 0.5)); // Minimum scale of 0.5
        console.log("Container width:", containerWidth, "Scale set to:", baseScale);
      }
    };

    calculateScale();
    window.addEventListener('resize', calculateScale);
    
    return () => window.removeEventListener('resize', calculateScale);
  }, []);

  // Scroll to current page when it changes
  useEffect(() => {
    if (currentPage && containerRef.current) {
      const pageElement = containerRef.current.querySelector(`[data-page-number="${currentPage}"]`);
      if (pageElement) {
        pageElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [currentPage]);

  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
    setLoading(false);
    setError(null);
    // Reset to first page when document loads
    setCurrentPage(1);
    setInputPage("1");
  };

  const onDocumentLoadError = (error: Error) => {
    console.error("Error loading PDF:", error);
    setError("Không thể tải PDF. Vui lòng thử lại.");
    setLoading(false);
  };

  const goToPage = (pageNumber: number) => {
    if (pageNumber >= 1 && numPages && pageNumber <= numPages) {
      setCurrentPage(pageNumber);
      setInputPage(pageNumber.toString());
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputPage(e.target.value);
  };

  const handleGoToPage = () => {
    const page = parseInt(inputPage);
    if (!isNaN(page)) {
      goToPage(page);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleGoToPage();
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

      <div className="border rounded overflow-auto flex-1 flex justify-center" ref={containerRef}>
        {pdfUrl && (
          <Document
            file={pdfUrl}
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

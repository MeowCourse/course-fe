import React, { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import { Button } from "@/components/ui/button";

pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

interface PDFViewerProps {
  pdfBlob: Blob;
}

const PDFViewer: React.FC<PDFViewerProps> = ({ pdfBlob }) => {
  const [numPages, setNumPages] = useState<number | null>(null);
  const [pageNumber, setPageNumber] = useState(1);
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
  useEffect(() => {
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

  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
    setLoading(false);
    setError(null);
  };

  const onDocumentLoadError = (error: Error) => {
    console.error("Error loading PDF:", error);
    setError("Không thể tải PDF. Vui lòng thử lại.");
    setLoading(false);
  };

  const goToPage = (pageNumber: number) => {
    if (pageNumber >= 1 && numPages && pageNumber <= numPages) {
      setPageNumber(pageNumber);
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
              <Page
                key={`page_${index + 1}`}
                pageNumber={index + 1}
                scale={scale}
                renderTextLayer={false}
                renderAnnotationLayer={false}
                className="shadow-lg border rounded"
              />
            ))}
          </Document>
        )}
      </div>
    </div>
  );
};

export default PDFViewer;

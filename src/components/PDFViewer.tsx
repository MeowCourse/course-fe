"use client";

import { useState, useEffect } from "react";
import { Worker, Viewer } from "@react-pdf-viewer/core";
import { defaultLayoutPlugin } from "@react-pdf-viewer/default-layout";
import "@react-pdf-viewer/core/lib/styles/index.css";
import "@react-pdf-viewer/default-layout/lib/styles/index.css";
import { getMediaFile } from "@/lib/storage.api";

interface PDFViewerProps {
  fileId: string;
}

export default function PDFViewer({ fileId }: PDFViewerProps) {
  const [error, setError] = useState<string | null>(null);
  const [pdfData, setPdfData] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  
  // Tạo plugin với layout mặc định
  const defaultLayoutPluginInstance = defaultLayoutPlugin({
    sidebarTabs: (defaultTabs) => [
      defaultTabs[0], // Thumbnails
      defaultTabs[1], // Bookmarks
    ],
  });

  useEffect(() => {
    const fetchPDF = async () => {
      try {
        setLoading(true);
        const blob = await getMediaFile(fileId, 'pdf');
        const pdfUrl = URL.createObjectURL(blob);
        setPdfData(pdfUrl);
      } catch (err) {
        console.error('Error fetching PDF:', err);
        setError('Không thể tải tài liệu PDF. Vui lòng thử lại sau.');
      } finally {
        setLoading(false);
      }
    };

    fetchPDF();
  }, [fileId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96 bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Đang tải PDF...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-96 bg-gray-50">
        <div className="text-center">
          <div className="text-red-500 mb-2">⚠️</div>
          <p className="text-red-600">{error}</p>
        </div>
      </div>
    );
  }

  if (!pdfData) {
    return null;
  }

  return (
    <div className="h-screen">
      <Worker workerUrl="https://unpkg.com/pdfjs-dist@3.11.174/build/pdf.worker.min.js">
        <Viewer
          theme="dark"
          fileUrl={pdfData}
          plugins={[defaultLayoutPluginInstance]}
          defaultScale={1.0}
        />
      </Worker>
    </div>
  );
}
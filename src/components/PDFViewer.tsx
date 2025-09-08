"use client";

import { useState } from "react";
import { Worker, Viewer } from "@react-pdf-viewer/core";
import { defaultLayoutPlugin } from "@react-pdf-viewer/default-layout";
import "@react-pdf-viewer/core/lib/styles/index.css";
import "@react-pdf-viewer/default-layout/lib/styles/index.css";

interface PDFViewerProps {
  fileUrl: string;
}

export default function PDFViewer({ fileUrl }: PDFViewerProps) {
  const [error] = useState<string | null>(null);
  
  // Tạo plugin với layout mặc định
  const defaultLayoutPluginInstance = defaultLayoutPlugin({
    sidebarTabs: (defaultTabs) => [
      defaultTabs[0], // Thumbnails
      defaultTabs[1], // Bookmarks
    ],
  });

  // Hàm xử lý lỗi khi tải PDF
  // Hiện tại đã bị comment trong component Viewer nên tạm thời không sử dụng
  // const handleDocumentLoadError = (error: Error | string) => {
  //   console.error('PDF load error:', error);
  //   setError('Không thể tải tài liệu PDF. Vui lòng thử lại sau.');
  // };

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

  return (
    <div className="h-screen">
      <Worker workerUrl="https://unpkg.com/pdfjs-dist@5.4.54/build/pdf.worker.mjs">
        <Viewer
          theme="dark"
          fileUrl={fileUrl}
          plugins={[defaultLayoutPluginInstance]}
          // onDocumentLoadError={handleDocumentLoadError}
          defaultScale={1.0}
        />
      </Worker>
    </div>
  );
}
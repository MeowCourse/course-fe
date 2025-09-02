"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Download, FileText } from "lucide-react";
import dynamic from "next/dynamic";

// Dynamic import để tránh SSR issues với PDF viewer
const PDFViewer = dynamic(() => import("@/components/PDFViewer"), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-96">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
        <p>Đang tải tài liệu...</p>
      </div>
    </div>
  ),
});

// Mock data cho tài liệu
const documents = [
  {
    id: 1,
    title: "Deep Work",
    description: "Cuốn sách về cách tập trung sâu và làm việc hiệu quả trong thời đại số",
    type: "PDF",
    size: "2.5 MB",
    uploadDate: "2024-01-15",
    fileName: "Deep Work.pdf",
    filePath: "/Deep Work.pdf",
    author: "Cal Newport"
  },
  {
    id: 2,
    title: "Tài liệu học React",
    description: "Hướng dẫn chi tiết về React và các khái niệm cơ bản",
    type: "PDF",
    size: "1.8 MB",
    uploadDate: "2024-01-10",
    fileName: "react-guide.pdf",
    filePath: "/react-guide.pdf",
    author: "React Team"
  },
  {
    id: 3,
    title: "JavaScript ES6+",
    description: "Các tính năng mới của JavaScript từ ES6 trở lên",
    type: "PDF",
    size: "3.2 MB",
    uploadDate: "2024-01-05",
    fileName: "js-es6.pdf",
    filePath: "/js-es6.pdf",
    author: "Mozilla Developer Network"
  }
];

export default function DocumentDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [document, setDocument] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const docId = parseInt(params.id as string);
    const foundDoc = documents.find(doc => doc.id === docId);
    
    if (foundDoc) {
      setDocument(foundDoc);
    }
    setLoading(false);
  }, [params.id]);

  if (loading) {
    return (
      <div className="container mx-auto p-6">
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
            <p>Đang tải...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!document) {
    return (
      <div className="container mx-auto p-6">
        <div className="text-center py-12">
          <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">Không tìm thấy tài liệu</h3>
          <p className="text-muted-foreground mb-4">
            Tài liệu bạn đang tìm kiếm không tồn tại hoặc đã bị xóa
          </p>
          <Button onClick={() => router.push('/library')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Quay lại thư viện
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      {/* Header */}
      <div className="mb-6">
        <Button 
          variant="ghost" 
          onClick={() => router.push('/library')}
          className="mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Quay lại thư viện
        </Button>
        
        <Card>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-2xl mb-2">{document.title}</CardTitle>
                <p className="text-muted-foreground mb-4">{document.description}</p>
                
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <span>Tác giả: {document.author}</span>
                  <span>Kích thước: {document.size}</span>
                  <span>Ngày tải lên: {new Date(document.uploadDate).toLocaleDateString('vi-VN')}</span>
                </div>
              </div>
              
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Tải xuống
              </Button>
            </div>
          </CardHeader>
        </Card>
      </div>

      {/* PDF Viewer */}
      <Card>
        <CardContent className="p-0">
          <PDFViewer fileUrl={document.filePath} />
        </CardContent>
      </Card>
    </div>
  );
}
"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, FileText, Download, Eye } from "lucide-react";
import Link from "next/link";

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
    thumbnail: "/api/thumbnail/Deep Work.pdf"
  },
  {
    id: 2,
    title: "Tài liệu học React",
    description: "Hướng dẫn chi tiết về React và các khái niệm cơ bản",
    type: "PDF",
    size: "1.8 MB",
    uploadDate: "2024-01-10",
    fileName: "react-guide.pdf",
    thumbnail: "/api/thumbnail/react-guide.pdf"
  },
  {
    id: 3,
    title: "JavaScript ES6+",
    description: "Các tính năng mới của JavaScript từ ES6 trở lên",
    type: "PDF",
    size: "3.2 MB",
    uploadDate: "2024-01-05",
    fileName: "js-es6.pdf",
    thumbnail: "/api/thumbnail/js-es6.pdf"
  }
];

export default function LibraryPage() {
  const [searchTerm, setSearchTerm] = useState("");
  
  const filteredDocuments = documents.filter(doc => 
    doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doc.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Thư viện tài liệu</h1>
        <p className="text-muted-foreground">
          Khám phá và đọc các tài liệu học tập được tuyển chọn
        </p>
      </div>

      {/* Thanh tìm kiếm */}
      <div className="mb-6">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Tìm kiếm tài liệu..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Danh sách tài liệu */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredDocuments.map((doc) => (
          <Card key={doc.id} className="hover:shadow-lg transition-shadow">
            {/* Thumbnail */}
            <div className="relative h-48 bg-gray-100 rounded-t-lg overflow-hidden">
              <img
                src={doc.thumbnail}
                alt={`${doc.title} thumbnail`}
                className="w-full h-full object-contain"
                onError={(e) => {
                  // Fallback to placeholder if thumbnail fails to load
                  const target = e.target as HTMLImageElement;
                  target.src = `data:image/svg+xml,${encodeURIComponent(`
                    <svg width="200" height="280" xmlns="http://www.w3.org/2000/svg">
                      <rect width="200" height="280" fill="#f3f4f6"/>
                      <rect x="20" y="20" width="160" height="240" fill="white" stroke="#d1d5db" stroke-width="2"/>
                      <text x="100" y="140" text-anchor="middle" fill="#6b7280" font-family="Arial, sans-serif" font-size="14">PDF</text>
                      <text x="100" y="160" text-anchor="middle" fill="#9ca3af" font-family="Arial, sans-serif" font-size="12">Preview</text>
                      <text x="100" y="180" text-anchor="middle" fill="#9ca3af" font-family="Arial, sans-serif" font-size="12">Not Available</text>
                    </svg>
                  `)}`;
                }}
              />
              <div className="absolute top-2 right-2">
                <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                  {doc.type}
                </span>
              </div>
            </div>
            
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">{doc.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                {doc.description}
              </p>
              
              <div className="text-xs text-muted-foreground mb-4 space-y-1">
                <div>Kích thước: {doc.size}</div>
                <div>Ngày tải lên: {new Date(doc.uploadDate).toLocaleDateString('vi-VN')}</div>
              </div>

              <div className="flex gap-2">
                <Button asChild size="sm" className="flex-1">
                  <Link href={`/library/${doc.id}`}>
                    <Eye className="h-4 w-4 mr-1" />
                    Đọc
                  </Link>
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredDocuments.length === 0 && (
        <div className="text-center py-12">
          <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">Không tìm thấy tài liệu</h3>
          <p className="text-muted-foreground">
            Thử tìm kiếm với từ khóa khác hoặc xem lại danh sách tài liệu
          </p>
        </div>
      )}
    </div>
  );
}
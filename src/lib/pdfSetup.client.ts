"use client";

// Thiết lập worker cho pdf.js chỉ trên client
import { pdfjs } from 'react-pdf';

const base = typeof window !== 'undefined' ? (process.env.NEXT_PUBLIC_BASE_PATH ?? '') : '';
// Đảm bảo không có dấu gạch chéo kép
const workerPath = `${base}/pdf.worker.min.mjs`.replace(/\/\/+/g, '/');

if (typeof window !== 'undefined') {
  pdfjs.GlobalWorkerOptions.workerSrc = workerPath;
}
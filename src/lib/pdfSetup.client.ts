// "use client";

// // Thiết lập worker cho pdf.js chỉ trên client
// if (typeof window !== 'undefined') {
//   // Lazy require to avoid touching pdfjs during SSR
//   const { pdfjs } = require('react-pdf');
//   const base = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
//   const workerPath = `${base}/pdf.worker.min.mjs`.replace(/\/\/+/g, '/');
//   pdfjs.GlobalWorkerOptions.workerSrc = workerPath;
// }
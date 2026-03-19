// // Client-only utility to render PDF pages to blobs
// import { pdfjs } from 'react-pdf';

// interface RenderPdfOptions {
//   scale?: number;
//   width?: number;
//   height?: number;
// }

// /**
//  * Render a PDF page to a blob image
//  * @param pdfSource - PDF file or URL
//  * @param pageNumber - Page number to render (1-based)
//  * @param options - Rendering options
//  * @returns Promise<Blob> - The rendered image as blob
//  */
// export async function renderPdfToBlob(
//   pdfSource: File | string,
//   pageNumber: number = 1,
//   options: RenderPdfOptions = {}
// ): Promise<Blob> {
//   try {
//     if (typeof window === 'undefined' || typeof document === 'undefined') {
//       throw new Error('renderPdfToBlob is only available in the browser');
//     }

//     let source: string | ArrayBuffer;

//     if (pdfSource instanceof File) {
//       // Convert File to ArrayBuffer
//       source = await pdfSource.arrayBuffer();
//     } else {
//       source = pdfSource;
//     }

//     // Load PDF document
//     const loadingTask = pdfjs.getDocument(source);
//     const pdf = await loadingTask.promise;

//     // Get the specified page
//     const page = await pdf.getPage(pageNumber);

//     // Calculate scale
//     let scale = options.scale || 1.0;

//     if (options.width || options.height) {
//       const viewport = page.getViewport({ scale: 1.0 });
//       const originalWidth = viewport.width;
//       const originalHeight = viewport.height;

//       if (options.width && options.height) {
//         // Fit to both dimensions
//         const scaleX = options.width / originalWidth;
//         const scaleY = options.height / originalHeight;
//         scale = Math.min(scaleX, scaleY);
//       } else if (options.width) {
//         scale = options.width / originalWidth;
//       } else if (options.height) {
//         scale = options.height / originalHeight;
//       }
//     }

//     // Create viewport with calculated scale
//     const viewport = page.getViewport({ scale });

//     // Create canvas
//     const canvas = document.createElement('canvas');
//     const context = canvas.getContext('2d');

//     if (!context) {
//       throw new Error('Unable to get canvas context');
//     }

//     canvas.height = viewport.height;
//     canvas.width = viewport.width;

//     // Render PDF page to canvas
//     const renderContext = {
//       canvasContext: context,
//       viewport: viewport,
//       canvas: canvas,
//     };

//     await page.render(renderContext).promise;

//     // Convert canvas to blob
//     return new Promise((resolve, reject) => {
//       canvas.toBlob(
//         (blob) => {
//           if (blob) {
//             resolve(blob);
//           } else {
//             reject(new Error('Failed to convert canvas to blob'));
//           }
//         },
//         'image/png',
//         1.0
//       );
//     });
//   } catch (error) {
//     console.error('Error rendering PDF to blob:', error);
//     throw error;
//   }
// }

// /**
//  * Render multiple PDF pages to blobs
//  * @param pdfSource - PDF file or URL
//  * @param pageNumbers - Array of page numbers to render
//  * @param options - Rendering options
//  * @returns Promise<Blob[]> - Array of rendered images as blobs
//  */
// export async function renderPdfPagesToBlobs(
//   pdfSource: File | string,
//   pageNumbers: number[],
//   options: RenderPdfOptions = {}
// ): Promise<Blob[]> {
//   const blobs: Blob[] = [];

//   for (const pageNumber of pageNumbers) {
//     const blob = await renderPdfToBlob(pdfSource, pageNumber, options);
//     blobs.push(blob);
//   }

//   return blobs;
// }
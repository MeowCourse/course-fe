import * as pdfjsLib from 'pdfjs-dist';

// Cấu hình worker cho PDF.js
pdfjsLib.GlobalWorkerOptions.workerSrc =
  'https://unpkg.com/pdfjs-dist@5.4.54/build/pdf.worker.min.js';

export interface PDFThumbnailOptions {
  scale?: number;
  width?: number;
  height?: number;
  quality?: number;
}

/**
 * Interface for PDF render context
 */
export interface PDFRenderContext {
  canvasContext: CanvasRenderingContext2D;
  viewport: {
    width: number;
    height: number;
    scale: number;
  }; // PDFPageViewport type from pdf.js
}

/**
 * Generate thumbnail từ trang đầu tiên của PDF
 * @param pdfUrl - URL của file PDF
 * @param options - Tùy chọn cho thumbnail
 * @returns Promise<string> - Data URL của thumbnail
 */
export async function generatePDFThumbnail(
  pdfUrl: string,
  options: PDFThumbnailOptions = {}
): Promise<string> {
  const {
    scale = 0.5,
    width = 200,
    height = 280,
    quality = 0.8
  } = options;

  try {
    // Load PDF document
    const loadingTask = pdfjsLib.getDocument(pdfUrl);
    const pdf = await loadingTask.promise;
    
    // Get first page
    const page = await pdf.getPage(1);
    
    // Calculate viewport
    const viewport = page.getViewport({ scale });
    
    // Create canvas
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    
    if (!context) {
      throw new Error('Cannot get canvas context');
    }
    
    // Set canvas dimensions
    canvas.width = width;
    canvas.height = height;
    
    // Calculate scale to fit the page in the desired dimensions
    const scaleX = width / viewport.width;
    const scaleY = height / viewport.height;
    const finalScale = Math.min(scaleX, scaleY) * scale;
    
    const scaledViewport = page.getViewport({ scale: finalScale });
    
    // Center the page in the canvas
    const offsetX = (width - scaledViewport.width) / 2;
    const offsetY = (height - scaledViewport.height) / 2;
    
    // Fill background with white
    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, width, height);
    
    // Save context and apply offset
    context.save();
    context.translate(offsetX, offsetY);
    
    // Render page
    const renderContext = {
      canvasContext: context,
      viewport: scaledViewport,
      canvas // Add canvas property required by PDFjs v5
    };
    
    const renderTask = page.render(renderContext);
    await renderTask.promise;
    // Restore context
    context.restore();
    
    // Convert to data URL
    const dataUrl = canvas.toDataURL('image/jpeg', quality);
    
    // Cleanup
    pdf.destroy();
    
    return dataUrl;
  } catch (error) {
    console.error('Error generating PDF thumbnail:', error);
    throw new Error('Failed to generate PDF thumbnail');
  }
}

/**
 * Chuyển data URL thành File object
 * @param dataUrl - Data URL của thumbnail
 * @param filename - Tên file (mặc định là 'thumbnail.jpg')
 * @returns File object
 */
export function dataUrlToFile(dataUrl: string, filename: string = 'thumbnail.jpg'): File {
  try {
    // Tách phần header và data
    const arr = dataUrl.split(',');
    const mime = arr[0].match(/:(.*?);/)?.[1] || 'image/jpeg';
    const bstr = atob(arr[1]);
    
    // Chuyển thành Uint8Array
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    
    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }
    
    // Tạo File object
    return new File([u8arr], filename, { type: mime });
  } catch (error) {
    console.error('Error converting data URL to file:', error);
    throw new Error('Failed to convert data URL to file');
  }
}
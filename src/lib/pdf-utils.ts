import * as pdfjsLib from 'pdfjs-dist';

// Cấu hình worker cho PDF.js
pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://unpkg.com/pdfjs-dist@3.11.174/build/pdf.worker.min.js';

export interface PDFThumbnailOptions {
  scale?: number;
  width?: number;
  height?: number;
  quality?: number;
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
    };
    
    await page.render(renderContext).promise;
    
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
 * Generate multiple thumbnails từ PDF
 * @param pdfUrl - URL của file PDF
 * @param pageCount - Số trang cần tạo thumbnail (mặc định là 3)
 * @param options - Tùy chọn cho thumbnail
 * @returns Promise<string[]> - Array các data URL của thumbnails
 */
export async function generateMultiplePDFThumbnails(
  pdfUrl: string,
  pageCount: number = 3,
  options: PDFThumbnailOptions = {}
): Promise<string[]> {
  const {
    scale = 0.3,
    width = 150,
    height = 200,
    quality = 0.7
  } = options;

  try {
    const loadingTask = pdfjsLib.getDocument(pdfUrl);
    const pdf = await loadingTask.promise;
    
    const totalPages = pdf.numPages;
    const pagesToRender = Math.min(pageCount, totalPages);
    const thumbnails: string[] = [];
    
    for (let i = 1; i <= pagesToRender; i++) {
      const page = await pdf.getPage(i);
      const viewport = page.getViewport({ scale });
      
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('2d');
      
      if (!context) continue;
      
      canvas.width = width;
      canvas.height = height;
      
      const scaleX = width / viewport.width;
      const scaleY = height / viewport.height;
      const finalScale = Math.min(scaleX, scaleY) * scale;
      
      const scaledViewport = page.getViewport({ scale: finalScale });
      
      const offsetX = (width - scaledViewport.width) / 2;
      const offsetY = (height - scaledViewport.height) / 2;
      
      context.fillStyle = '#ffffff';
      context.fillRect(0, 0, width, height);
      
      context.save();
      context.translate(offsetX, offsetY);
      
      const renderContext = {
        canvasContext: context,
        viewport: scaledViewport,
      };
      
      await page.render(renderContext).promise;
      context.restore();
      
      const dataUrl = canvas.toDataURL('image/jpeg', quality);
      thumbnails.push(dataUrl);
    }
    
    pdf.destroy();
    return thumbnails;
  } catch (error) {
    console.error('Error generating multiple PDF thumbnails:', error);
    throw new Error('Failed to generate PDF thumbnails');
  }
}

/**
 * Get PDF metadata
 * @param pdfUrl - URL của file PDF
 * @returns Promise với thông tin metadata
 */
export async function getPDFMetadata(pdfUrl: string) {
  try {
    const loadingTask = pdfjsLib.getDocument(pdfUrl);
    const pdf = await loadingTask.promise;
    
    const metadata = await pdf.getMetadata();
    const numPages = pdf.numPages;
    
    pdf.destroy();
    
    return {
      numPages,
      title: metadata.info?.Title || '',
      author: metadata.info?.Author || '',
      subject: metadata.info?.Subject || '',
      creator: metadata.info?.Creator || '',
      producer: metadata.info?.Producer || '',
      creationDate: metadata.info?.CreationDate || null,
      modificationDate: metadata.info?.ModDate || null,
    };
  } catch (error) {
    console.error('Error getting PDF metadata:', error);
    throw new Error('Failed to get PDF metadata');
  }
}
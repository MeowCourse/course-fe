
import { axiosInstance } from '@/lib/axios';

export interface UploadResponse {
  bucket: string;
  filePath: string;
  lastModified: string;
  mimeType: string;
  objectKey: string;
  originalName: string;
  size: number;
  status: 'AVAILABLE' | 'DELETED' | 'PENDING';
  uploadedBy: string;
}
export const uploadFile = async (file: File): Promise<UploadResponse> => {
  const formData = new FormData();
  formData.append('file', file);

  const response = await axiosInstance.post<UploadResponse>('/storage/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

  return response.data;
};

export const getFile = async (id: string): Promise<UploadResponse> => {
  const response = await axiosInstance.get<UploadResponse>(`/storage/get/${id}`);
  return response.data;
};

export const getMediaFile = async (id: string, type: 'image' | 'video' | 'pdf' = 'image'): Promise<Blob> => {
  try {
    let acceptHeader = 'image/*';
    let expectedContentType = 'image/';
    
    if (type === 'video') {
      acceptHeader = 'video/*';
      expectedContentType = 'video/';
    } else if (type === 'pdf') {
      acceptHeader = 'application/pdf';
      expectedContentType = 'application/pdf';
    }

    const response = await axiosInstance.get(`/storage/get/${id}`, {
      responseType: 'blob', // ← BẮT BUỘC để nhận về dữ liệu blob
      headers: {
        Accept: acceptHeader,
      },
    });

    const contentType = response.headers['content-type'];
    if (!contentType?.startsWith(expectedContentType)) {
      throw new Error(`Loại nội dung không hợp lệ. Mong đợi '${expectedContentType}', nhận được '${contentType}'`);
    }

    return response.data; // ← Trả về Blob
  } catch (error) {
    console.error('Lỗi trong getMediaFile:', error);
    throw error; // Ném lỗi để component có thể xử lý
  }
};

export const downloadFile = async (id: string): Promise<Blob> => {
  const response = await axiosInstance.get(`/storage/download/${id}`, {
    responseType: 'blob',
  });
  return response.data;
};

export const downloadPDFFile = async (fileId: string, fileName?: string) => {
  try {
    const blob = await getMediaFile(fileId, 'pdf');
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName || `document-${fileId}.pdf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  } catch (error) {
    console.error('Error downloading PDF:', error);
    throw error;
  }
};

export const deleteFile = async (id: string): Promise<void> => {
  await axiosInstance.delete(`/storage/delete/${id}`);
};
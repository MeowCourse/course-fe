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

export const getMediaFile = async (id: string, type: 'image' | 'video' = 'image'): Promise<Blob> => {
  try {
    const response = await axiosInstance.get(`/storage/get/${id}`, {
      responseType: 'blob', // ← BẮT BUỘC
      headers: {
        Accept: type === 'image' ? 'image/*' : 'video/*',
      },
    });

    const contentType = response.headers['content-type'];
    if (!contentType?.startsWith('image/')) {
      throw new Error(`Not an image: ${contentType}`);
    }

    return response.data; // ← Trả về Blob
  } catch (error) {
    console.error('Error in getMediaFile:', error);
    throw error; // ném lỗi để component xử lý
  }
};

export const downloadFile = async (id: string): Promise<Blob> => {
  const response = await axiosInstance.get(`/storage/download/${id}`, {
    responseType: 'blob',
  });
  return response.data;
};

export const deleteFile = async (id: string): Promise<void> => {
  await axiosInstance.delete(`/storage/delete/${id}`);
};
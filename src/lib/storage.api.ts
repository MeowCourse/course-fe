import { axiosInstance } from '@/lib/axios';

export interface UploadResponse {
  id: string;
  url: string;
  filename: string;
  size: number;
  contentType: string;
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

export const downloadFile = async (id: string): Promise<Blob> => {
  const response = await axiosInstance.get(`/storage/download/${id}`, {
    responseType: 'blob',
  });
  return response.data;
};

export const deleteFile = async (id: string): Promise<void> => {
  await axiosInstance.delete(`/storage/delete/${id}`);
};
import { axiosInstance } from '@/lib/axios';
import { LibraryDocument } from './types';

export type GetLibraryQuery = {
  page?: number;
  limit?: number;
  search?: string;
  category?: string;
};

export type PaginatedLibraryResponse = {
  data: LibraryDocument[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

export type CreateLibraryDocumentPayload = {
  title: string;
  description: string;
  type: string;
  category?: string;
};

export type LibraryDocumentResponse = {
  data: LibraryDocument;
};

export type UploadMediaPayload = {
  file: File;
};

export type AddMediaPayload = {
  fileId: string;
  thumbnailId: string;
};

// Alias để sử dụng trong các hàm trả về trực tiếp
export type LibraryDocumentData = LibraryDocument;

// Get all library documents with pagination and search
export async function getLibraryDocuments(params: GetLibraryQuery = {}): Promise<PaginatedLibraryResponse> {
  const res = await axiosInstance.get<PaginatedLibraryResponse>('/library', { params });
  return res.data;
}

// Get single library document by ID
export async function getLibraryDocument(id: string) {
  const res = await axiosInstance.get<LibraryDocumentResponse>(`/library/${id}`);
  return res;
}

// Get single library document by ID and return only the data
export async function getLibraryDocumentById(id: string): Promise<LibraryDocument> {
  const res = await axiosInstance.get<LibraryDocumentResponse>(`/library/${id}`);
  return res.data.data;
}

// Create new library document
export async function createLibraryDocument(payload: CreateLibraryDocumentPayload) {
  const res = await axiosInstance.post<LibraryDocumentResponse>('/library', payload);
  return res;
}

// Update library document
export async function updateLibraryDocument(id: string, payload: Partial<CreateLibraryDocumentPayload>) {
  const res = await axiosInstance.put<LibraryDocumentResponse>(`/library/${id}`, payload);
  return res;
}

// Delete library document
export async function deleteLibraryDocument(id: string) {
  const res = await axiosInstance.delete<{ message: string }>(`/library/${id}`);
  return res;
}

// Upload media to library
export async function uploadMedia(id: string, file: File) {
  const formData = new FormData();
  formData.append('file', file);
  
  const res = await axiosInstance.post(`/library/${id}/upload-media`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return res;
}

// Add media document to library
export async function addMedia(id: string, payload: AddMediaPayload) {
  const res = await axiosInstance.post(`/library/${id}/add-media`, payload);
  return res;
}
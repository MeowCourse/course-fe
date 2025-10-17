import { axiosInstance } from '@/lib/axios';
import type {
  LibraryDocument,
  LibraryDetail,
  GetLibraryQuery,
  CreateLibraryPayload,
  AddMediaPayload,
  LibraryData,
  LibraryFetchResponse,
} from './types';

export async function getLibraryDocuments(params: GetLibraryQuery = {}): Promise<LibraryData> {
  const defaultParams = { page: 1, limit: 10 };
  const queryParams = { ...defaultParams, ...params };
  const res = await axiosInstance.get<LibraryFetchResponse>('/library', { params: queryParams });
  return res.data.data;
}

export async function getLibraryDocumentById(id: string): Promise<LibraryDetail> {
  const res = await axiosInstance.get<LibraryDetail>(`/library/${id}`);
  return res.data;
}

export async function createLibraryDocument(payload: CreateLibraryPayload): Promise<LibraryDocument> {
  const res = await axiosInstance.post<LibraryDocument>('/library', payload);
  return res.data;
}

export async function deleteLibraryDocument(id: string): Promise<void> {
  await axiosInstance.delete(`/library/${id}`);
}

export async function uploadMedia(id: string, file: File) {
  const res = await axiosInstance.post(`/library/${id}/upload-media`, file, {
    headers: {
      'Content-Type': file.type,
    },
  });
  return res.data;
}

export async function addMedia(id: string, payload: AddMediaPayload) {
  const res = await axiosInstance.post(`/library/${id}/add-media`, payload);
  return res.data;
}

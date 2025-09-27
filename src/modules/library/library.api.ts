import { axiosInstance } from '@/lib/axios';
import { timeAgo } from '@/lib/time';
import mockLibraryDocuments from './mock';
import type {
  ApiLibraryDocument,
  ApiLibraryDetail,
  ApiFileMetadata,
  ApiGetLibraryQuery,
  ApiCreateLibraryPayload,
  ApiAddMediaPayload,
} from './types';

export async function getLibraryDocuments(params: ApiGetLibraryQuery = {}): Promise<ApiLibraryDocument[]> {
  const useMock = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'
  if (useMock) {
    // simulate network delay
    await new Promise((r) => setTimeout(r, 200))
    return mockLibraryDocuments
  }

  const res = await axiosInstance.get<ApiLibraryDocument[]>('/library', { params })
  return res.data
}

export async function getLibraryDocumentById(id: string): Promise<ApiLibraryDetail> {
  const res = await axiosInstance.get<ApiLibraryDetail>(`/library/${id}`);
  return res.data;
}

export async function createLibraryDocument(payload: ApiCreateLibraryPayload): Promise<ApiLibraryDocument> {
  const res = await axiosInstance.post<ApiLibraryDocument>('/library', payload);
  return res.data;
}

export async function deleteLibraryDocument(id:string): Promise<void> {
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

export async function addMedia(id: string, payload: ApiAddMediaPayload) {
  const res = await axiosInstance.post(`/library/${id}/add-media`, payload);
  return res.data;
}

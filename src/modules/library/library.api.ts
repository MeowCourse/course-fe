import { axiosInstance } from '@/lib/axios';

export type LibraryDocument = {
  id: string;
  title: string;
  thumbnailId: string;
  visible?: boolean;
};

export type LibraryDetail = {
    id: string;
    title: string;
    filesMetadata: FileMetadata[];
    thumbnailId: string;
    visible: boolean;
};

export type FileMetadata = {
    id: string;
    thumbnailId: string;
};

export type GetLibraryQuery = {
  page?: number;
  limit?: number;
};

export type CreateLibraryPayload = {
  title: string;
  thumbnailId: string;
  visible: boolean;
};

export type AddMediaPayload = {
  fileId: string;
  thumbnailId: string;
};

export async function getLibraryDocuments(params: GetLibraryQuery = {}): Promise<LibraryDocument[]> {
  const res = await axiosInstance.get<LibraryDocument[]>('/library', { params });
  return res.data;
}

export async function getLibraryDocumentById(id: string): Promise<LibraryDetail> {
  const res = await axiosInstance.get<LibraryDetail>(`/library/${id}`);
  return res.data;
}

export async function createLibraryDocument(payload: CreateLibraryPayload): Promise<LibraryDocument> {
  const res = await axiosInstance.post<LibraryDocument>('/library', payload);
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

export async function addMedia(id: string, payload: AddMediaPayload) {
  const res = await axiosInstance.post(`/library/${id}/add-media`, payload);
  return res.data;
}

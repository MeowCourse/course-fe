import { axiosInstance } from '@/lib/axios';

export interface LibraryEntry {
  id: string;
  title: string;
  thumbnailId: string;
  visible: boolean;
  createdAt: string;
  updatedAt: string;
}
export interface CreateLibraryRequest {
  title: string;
  thumbnailId: string;
  visible: boolean;
}

export interface AddMediaRequest {
  id: string;
  file: File;
}

export interface UploadMediaRequest {
  file: File;
  id: string;
}

// Get all library entries
export const getLibraryEntries = async (): Promise<LibraryEntry[]> => {
  const response = await axiosInstance.get('/library');
  return response.data;
};

// Create new library entry
export const createLibraryEntry = async (data: CreateLibraryRequest): Promise<LibraryEntry> => {
  const formData = new FormData();
  formData.append('title', data.title);
  formData.append('thumbnailId', data.thumbnailId);
  formData.append('visible', data.visible.toString());
  const response = await axiosInstance.post('/library', {
    title: data.title,
    thumbnailId: data.thumbnailId,
    visible: data.visible
  });
  return response.data;
};

// Add existing media to library entry
export const addMediaToLibrary = async (data: AddMediaRequest): Promise<LibraryEntry> => {
  const formData = new FormData();
  formData.append('file', data.file);

  const response = await axiosInstance.post(`/library/${data.id}/add-media`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

// Upload media file and add to library entry
export const uploadMediaToLibrary = async (data: UploadMediaRequest): Promise<LibraryEntry> => {
  const formData = new FormData();
  formData.append('file', data.file);
  formData.append('id', data.id);

  const response = await axiosInstance.post('/library/upload-media', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

// Delete library entry
export const deleteLibraryEntry = async (id: string): Promise<void> => {
  await axiosInstance.delete(`/library/${id}`);
};

// Update library entry
export const updateLibraryEntry = async (id: string, data: Partial<CreateLibraryRequest>): Promise<LibraryEntry> => {
  const formData = new FormData();
  if (data.title) {
    formData.append('title', data.title);
  }
  if (data.thumbnailId) {
    formData.append('thumbnailId', data.thumbnailId);
  }
  if (data.visible !== undefined) {
    formData.append('visible', data.visible.toString());
  }

  const response = await axiosInstance.put(`/library/${id}`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};
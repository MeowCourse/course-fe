export interface LibraryEntry {
  id: string;
  title: string;
  thumbnailId: string;
  visible: boolean;
}

export interface CreateLibraryRequest {
  title: string;
  thumbnailId: string;
  visible: boolean;
}

export interface AddMediaRequest {
  fileId: string;
  thumbnailId: string;
  id: string;
}

export interface UploadMediaRequest {
  file: File;
  id: string;
}
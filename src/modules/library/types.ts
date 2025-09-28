// Library represents a collection of documents
export type Library = {
  id: string;
  title: string;
  description?: string;
  thumbnailId?: string;
  documentsCount: number;
  visible: boolean;
  createdAt: string;
  updatedAt: string;
};

// Document represents individual files within a library
export type LibraryDocument = {
  id: string;
  title: string;
  description?: string;
  libraryId: string;
  filesMetadata: {
    id: string;
    fileName: string;
    fileSize: number;
    mimeType: string;
    thumbnailId: string | null;
  }[];
  thumbnailId?: string;
  filePath?: string;
  visible: boolean;
  createdAt: string;
  updatedAt: string;
};

// API-specific types used by the library API module
export type ApiFileMetadata = {
  id: string;
  thumbnailId: string | null;
};

export type FileMetadata = {
  id: string;
  name: string;
  mimeType: string;
  size: number;
  thumbnailId: string;
};

export type ApiLibraryDocument = {
  id: string;
  title: string;
  thumbnailId: string | null;
  description?: string;
  updatedAt?: string;
  visible?: boolean;
};

export type ApiLibraryDetail = {
  id: string;
  title: string;
  filesMetadata: FileMetadata[];
  thumbnailId: string | null;
  visible: boolean;
  description?: string;
  updatedAt?: string;
};

export type ApiGetLibraryQuery = {
  page?: number;
  limit?: number;
};

export type ApiCreateLibraryPayload = {
  title: string;
  thumbnailId: string;
  visible: boolean;
};

export type ApiAddMediaPayload = {
  fileId: string;
  thumbnailId: string;
};

export type DocumentMedia = {
  fileId: string;
  thumbnailId: string;
};

export type LibraryFilters = {
  search: string;
  category: string;
  type: string;
};

export type DocumentFilters = {
  search: string;
  type: string;
};

export type LibraryState = {
  libraries: Library[];
  loading: boolean;
  error: string | null;
  filters: LibraryFilters;
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

export type DocumentState = {
  documents: LibraryDocument[];
  loading: boolean;
  error: string | null;
  filters: DocumentFilters;
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

export type LibraryCategory = {
  id: string;
  name: string;
  count: number;
};

export const DOCUMENT_TYPES = [
  { value: 'PDF', label: 'PDF' },
  { value: 'DOC', label: 'Word Document' },
  { value: 'DOCX', label: 'Word Document (New)' },
  { value: 'PPT', label: 'PowerPoint' },
  { value: 'PPTX', label: 'PowerPoint (New)' },
  { value: 'XLS', label: 'Excel' },
  { value: 'XLSX', label: 'Excel (New)' },
  { value: 'TXT', label: 'Text File' },
  { value: 'OTHER', label: 'Other' },
] as const;

export const LIBRARY_CATEGORIES = [
  { value: 'frontend', label: 'Frontend Development' },
  { value: 'backend', label: 'Backend Development' },
  { value: 'mobile', label: 'Mobile Development' },
  { value: 'devops', label: 'DevOps' },
  { value: 'design', label: 'UI/UX Design' },
  { value: 'programming', label: 'Programming Languages' },
  { value: 'database', label: 'Database' },
  { value: 'general', label: 'General' },
] as const;
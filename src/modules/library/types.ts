export type LibraryDocument = {
  id: string;
  title: string;
  description: string;
  type: 'PDF' | 'DOC' | 'DOCX' | 'PPT' | 'PPTX' | 'XLS' | 'XLSX' | 'TXT' | 'OTHER';
  category: string;
  size: string;
  uploadDate: string;
  fileName: string;
  filePath: string;
  author: string;
  thumbnail?: string;
  downloadCount?: number;
  viewCount?: number;
  tags?: string[];
  documents?: DocumentMedia[];
  createdAt: string;
  updatedAt: string;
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

export type LibraryState = {
  documents: LibraryDocument[];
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
import { z } from 'zod';

// File Metadata Schema
export const FileMetadataSchema = z.object({
  id: z.string(),
  name: z.string(),
  mimeType: z.string(),
  size: z.number(),
  thumbnailId: z.string().nullable(),
});

// Library Document Schema
export const LibraryDocumentSchema = z.object({
  id: z.string(),
  title: z.string(),
  thumbnailId: z.string().nullable(),
  description: z.string().optional(),
  updatedAt: z.string().optional(),
  visible: z.boolean().optional(),
});

// Library Detail Schema (with files metadata)
export const LibraryDetailSchema = z.object({
  id: z.string(),
  title: z.string(),
  filesMetadata: z.array(FileMetadataSchema),
  thumbnailId: z.string().nullable(),
  visible: z.boolean(),
  description: z.string().optional(),
  updatedAt: z.string().optional(),
});

// Pagination Schema
export const LibraryPaginationSchema = z.object({
  page: z.number(),
  limit: z.number(),
  total: z.number(),
  totalPages: z.number(),
  hasNext: z.boolean(),
  hasPrev: z.boolean(),
});

// Library Data Schema (wrapper with pagination)
export const LibraryDataSchema = z.object({
  data: z.array(LibraryDocumentSchema),
  mode: z.string(),
  offsetMeta: LibraryPaginationSchema,
});

// Library Fetch Response Schema (full API response)
export const LibraryFetchResponseSchema = z.object({
  status: z.string(),
  message: z.string(),
  data: LibraryDataSchema,
});

// Query Schemas
export const GetLibraryQuerySchema = z.object({
  page: z.number().optional(),
  limit: z.number().optional(),
});

// Payload Schemas
export const CreateLibraryPayloadSchema = z.object({
  title: z.string(),
  thumbnailId: z.string(),
  visible: z.boolean(),
});

export const AddMediaPayloadSchema = z.object({
  fileId: z.string(),
  thumbnailId: z.string(),
});

// Type inference from schemas
export type FileMetadata = z.infer<typeof FileMetadataSchema>;
export type LibraryDocument = z.infer<typeof LibraryDocumentSchema>;
export type LibraryDetail = z.infer<typeof LibraryDetailSchema>;
export type LibraryPagination = z.infer<typeof LibraryPaginationSchema>;
export type LibraryData = z.infer<typeof LibraryDataSchema>;
export type LibraryFetchResponse = z.infer<typeof LibraryFetchResponseSchema>;
export type GetLibraryQuery = z.infer<typeof GetLibraryQuerySchema>;
export type CreateLibraryPayload = z.infer<typeof CreateLibraryPayloadSchema>;
export type AddMediaPayload = z.infer<typeof AddMediaPayloadSchema>;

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
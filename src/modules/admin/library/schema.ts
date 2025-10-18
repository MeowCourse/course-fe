import { z } from 'zod';

// Core entity for admin library list
export const AdminLibraryEntrySchema = z.object({
  id: z.string(),
  title: z.string(),
  thumbnailId: z.string().nullable().optional(),
  visible: z.boolean().default(true),
});

// Create/Update payloads
export const CreateAdminLibrarySchema = z.object({
  title: z.string().min(1),
  thumbnailId: z.string(),
  visible: z.boolean().default(true),
});

export const UpdateAdminLibrarySchema = CreateAdminLibrarySchema.partial();

// Media operations
export const AddMediaToLibrarySchema = z.object({
  id: z.string(),
  fileId: z.string(),
  thumbnailId: z.string().optional(),
  title: z.string(),
  description: z.string().optional(),
});

export const UploadMediaToLibrarySchema = z.object({
  id: z.string(),
  file: z.custom<File>((v) => v instanceof File, { message: 'Invalid file' }),
});

// Type inference
export type AdminLibraryEntry = z.infer<typeof AdminLibraryEntrySchema>;
export type CreateAdminLibrary = z.infer<typeof CreateAdminLibrarySchema>;
export type UpdateAdminLibrary = z.infer<typeof UpdateAdminLibrarySchema>;
export type AddMediaToLibrary = z.infer<typeof AddMediaToLibrarySchema>;
export type UploadMediaToLibrary = z.infer<typeof UploadMediaToLibrarySchema>;

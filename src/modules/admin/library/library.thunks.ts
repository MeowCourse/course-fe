import { createAsyncThunk } from '@reduxjs/toolkit';
import { axiosInstance } from '@/lib/axios';
import {
  AdminLibraryEntrySchema,
  CreateAdminLibrarySchema,
  UpdateAdminLibrarySchema,
  AddMediaToLibrarySchema,
  UploadMediaToLibrarySchema,
  type AdminLibraryEntry,
  type CreateAdminLibrary,
  type UpdateAdminLibrary,
  type AddMediaToLibrary,
  type UploadMediaToLibrary,
} from './schema';

export const adminFetchLibraries = createAsyncThunk<AdminLibraryEntry[], void, { rejectValue: string }>(
  'adminLibrary/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get('/library');
      const parsed = AdminLibraryEntrySchema.array().parse(res.data);
      return parsed;
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to load libraries';
      return rejectWithValue(msg);
    }
  }
);

export const adminCreateLibrary = createAsyncThunk<AdminLibraryEntry, CreateAdminLibrary, { rejectValue: string }>(
  'adminLibrary/create',
  async (payload, { rejectWithValue }) => {
    try {
      const data = CreateAdminLibrarySchema.parse(payload);
      const res = await axiosInstance.post('/library', data);
      return AdminLibraryEntrySchema.parse(res.data);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to create library';
      return rejectWithValue(msg);
    }
  }
);

export const adminUpdateLibrary = createAsyncThunk<AdminLibraryEntry, { id: string; data: UpdateAdminLibrary }, { rejectValue: string }>(
  'adminLibrary/update',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const parsed = UpdateAdminLibrarySchema.parse(data);
      const res = await axiosInstance.put(`/library/${id}`, parsed);
      return AdminLibraryEntrySchema.parse(res.data);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to update library';
      return rejectWithValue(msg);
    }
  }
);

export const adminDeleteLibrary = createAsyncThunk<string, string, { rejectValue: string }>(
  'adminLibrary/delete',
  async (id, { rejectWithValue }) => {
    try {
      await axiosInstance.delete(`/library/${id}`);
      return id;
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to delete library';
      return rejectWithValue(msg);
    }
  }
);

export const adminAddMedia = createAsyncThunk<AdminLibraryEntry, AddMediaToLibrary, { rejectValue: string }>(
  'adminLibrary/addMedia',
  async (payload, { rejectWithValue }) => {
    try {
      const data = AddMediaToLibrarySchema.parse(payload);
      const res = await axiosInstance.post(`/library/${data.id}/add-media`, {
        fileId: data.fileId,
        thumbnailId: data.thumbnailId,
      });
      return AdminLibraryEntrySchema.parse(res.data);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to add media';
      return rejectWithValue(msg);
    }
  }
);

export const adminUploadMedia = createAsyncThunk<AdminLibraryEntry, UploadMediaToLibrary, { rejectValue: string }>(
  'adminLibrary/uploadMedia',
  async (payload, { rejectWithValue }) => {
    try {
      const data = UploadMediaToLibrarySchema.parse(payload);
      const formData = new FormData();
      formData.append('file', data.file);
      const res = await axiosInstance.post(`/library/${data.id}/upload-media`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return AdminLibraryEntrySchema.parse(res.data);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to upload media';
      return rejectWithValue(msg);
    }
  }
);

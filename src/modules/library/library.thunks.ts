import { createAsyncThunk } from '@reduxjs/toolkit';
import { axiosInstance } from '@/lib/axios';
import type {
  GetLibraryQuery,
  LibraryData,
  LibraryFetchResponse,
  LibraryDetail,
  CreateLibraryPayload,
  AddMediaPayload,
  LibraryDocument,
} from './types';

export const fetchLibraries = createAsyncThunk<LibraryData, GetLibraryQuery, { rejectValue: string }>(
  'library/fetchLibraries',
  async (params, { rejectWithValue }) => {
    try {
      const defaultParams = { page: 1, limit: 10 };
      const queryParams = { ...defaultParams, ...params };
      const res = await axiosInstance.get<LibraryFetchResponse>('/library', { params: queryParams });
      return res.data.data;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to fetch libraries';
      return rejectWithValue(message);
    }
  }
);

export const fetchLibraryById = createAsyncThunk<LibraryDetail, string, { rejectValue: string }>(
  'library/fetchLibraryById',
  async (id, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get<LibraryDetail>(`/library/${id}`);
      return res.data;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to fetch library';
      return rejectWithValue(message);
    }
  }
);

export const createLibrary = createAsyncThunk<
  LibraryDocument,
  CreateLibraryPayload,
  { rejectValue: string }
>('library/createLibrary', async (payload, { rejectWithValue }) => {
  try {
    const res = await axiosInstance.post<LibraryDocument>('/library', payload);
    return res.data;
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to create library';
    return rejectWithValue(message);
  }
});

export const deleteLibrary = createAsyncThunk<string, string, { rejectValue: string }>(
  'library/deleteLibrary',
  async (id, { rejectWithValue }) => {
    try {
      await axiosInstance.delete(`/library/${id}`);
      return id;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to delete library';
      return rejectWithValue(message);
    }
  }
);

export const addMedia = createAsyncThunk<any, { id: string; payload: AddMediaPayload }, { rejectValue: string }>(
  'library/addMedia',
  async ({ id, payload }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post(`/library/${id}/add-media`, payload);
      return res.data;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to add media';
      return rejectWithValue(message);
    }
  }
);

export const uploadMedia = createAsyncThunk<any, { id: string; file: File }, { rejectValue: string }>(
  'library/uploadMedia',
  async ({ id, file }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post(`/library/${id}/upload-media`, file, {
        headers: {
          'Content-Type': file.type,
        },
      });
      return res.data;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to upload media';
      return rejectWithValue(message);
    }
  }
);

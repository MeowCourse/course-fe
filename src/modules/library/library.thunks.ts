import { createAsyncThunk } from '@reduxjs/toolkit';
import { axiosInstance } from '@/lib/axios';
import type {
  GetLibraryQuery,
  LibraryData,
  LibraryDetail,
  LibraryDocument,
} from './types';

export const fetchLibraries = createAsyncThunk<LibraryData, GetLibraryQuery, { rejectValue: string }>(
  'library/fetchLibraries',
  async (params, { rejectWithValue }) => {
    try {
      const defaultParams = { page: 1, limit: 10 };
      const queryParams = { ...defaultParams, ...params };
      const res = await axiosInstance.get<LibraryData>('/library', { params: queryParams });
      return res.data;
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



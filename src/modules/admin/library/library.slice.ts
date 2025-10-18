import { createSlice } from '@reduxjs/toolkit';
import type { RootState } from '@/store';
import type { AdminLibraryEntry } from './schema';
import {
  adminFetchLibraries,
  adminCreateLibrary,
  adminUpdateLibrary,
  adminDeleteLibrary,
  adminAddMedia,
  adminUploadMedia,
} from './library.thunks';

interface AdminLibraryState {
  entries: AdminLibraryEntry[];
  loading: boolean;
  error: string | null;
}

const initialState: AdminLibraryState = {
  entries: [],
  loading: false,
  error: null,
};

const adminLibrarySlice = createSlice({
  name: 'adminLibrary',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(adminFetchLibraries.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(adminFetchLibraries.fulfilled, (state, action) => {
        state.loading = false;
        state.entries = action.payload;
      })
      .addCase(adminFetchLibraries.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? 'Failed to load libraries';
      })

      .addCase(adminCreateLibrary.pending, (state) => {
        state.error = null;
      })
      .addCase(adminCreateLibrary.fulfilled, (state, action) => {
        state.entries.unshift(action.payload);
      })
      .addCase(adminCreateLibrary.rejected, (state, action) => {
        state.error = action.payload ?? 'Failed to create library';
      })

      .addCase(adminUpdateLibrary.fulfilled, (state, action) => {
        const idx = state.entries.findIndex((e) => e.id === action.payload.id);
        if (idx !== -1) state.entries[idx] = action.payload;
      })

      .addCase(adminDeleteLibrary.fulfilled, (state, action) => {
        state.entries = state.entries.filter((e) => e.id !== action.payload);
      })

      .addCase(adminAddMedia.fulfilled, (state, action) => {
        const idx = state.entries.findIndex((e) => e.id === action.payload.id);
        if (idx !== -1) state.entries[idx] = action.payload;
      })

      .addCase(adminUploadMedia.fulfilled, (state, action) => {
        const idx = state.entries.findIndex((e) => e.id === action.payload.id);
        if (idx !== -1) state.entries[idx] = action.payload;
      });
  },
});

export const selectAdminLibrary = (state: RootState) => state.adminLibrary as AdminLibraryState;

export default adminLibrarySlice.reducer;

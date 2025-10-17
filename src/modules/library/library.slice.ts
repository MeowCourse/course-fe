import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '@/store';
import {
  fetchLibraries,
  fetchLibraryById,
} from './library.thunks';
import type { LibraryDocument, LibraryDetail, LibraryPagination } from './types';

export interface LibraryState {
  libraries: LibraryDocument[];
  currentLibrary: LibraryDetail | null;
  pagination: LibraryPagination | null;
  loading: boolean;
  error: string | null;
}

const initialState: LibraryState = {
  libraries: [],
  currentLibrary: null,
  pagination: null,
  loading: false,
  error: null,
};

const librarySlice = createSlice({
  name: 'library',
  initialState,
  reducers: {
    clearError(state) {
      state.error = null;
    },
    setCurrentLibrary(state, action: PayloadAction<LibraryDetail | null>) {
      state.currentLibrary = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // fetchLibraries
      .addCase(fetchLibraries.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchLibraries.fulfilled, (state, action) => {
        state.loading = false;
        state.libraries = action.payload.data;
        state.pagination = action.payload.offsetMeta;
      })
      .addCase(fetchLibraries.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? 'Failed to fetch libraries';
      })

      // fetchLibraryById
      .addCase(fetchLibraryById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchLibraryById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentLibrary = action.payload;
      })
      .addCase(fetchLibraryById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? 'Failed to fetch library';
      })

  },
});

export const { clearError, setCurrentLibrary } = librarySlice.actions;

export const selectLibrary = (state: RootState) => state.library;

export {
  fetchLibraries,
  fetchLibraryById,
};

export default librarySlice.reducer;

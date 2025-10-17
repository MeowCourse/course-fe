import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '@/store';
import {
  fetchLibraries,
  fetchLibraryById,
  createLibrary,
  deleteLibrary,
  addMedia,
  uploadMedia,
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

      // createLibrary
      .addCase(createLibrary.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createLibrary.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload) {
          state.libraries.push(action.payload);
        }
      })
      .addCase(createLibrary.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? 'Failed to create library';
      })

      // deleteLibrary
      .addCase(deleteLibrary.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteLibrary.fulfilled, (state, action) => {
        state.loading = false;
        state.libraries = state.libraries.filter((lib) => lib.id !== action.payload);
        if (state.currentLibrary?.id === action.payload) {
          state.currentLibrary = null;
        }
      })
      .addCase(deleteLibrary.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? 'Failed to delete library';
      })

      // addMedia
      .addCase(addMedia.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addMedia.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(addMedia.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? 'Failed to add media';
      })

      // uploadMedia
      .addCase(uploadMedia.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(uploadMedia.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(uploadMedia.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? 'Failed to upload media';
      });
  },
});

export const { clearError, setCurrentLibrary } = librarySlice.actions;

export const selectLibrary = (state: RootState) => state.library;

export {
  fetchLibraries,
  fetchLibraryById,
  createLibrary,
  deleteLibrary,
  addMedia,
  uploadMedia,
};

export default librarySlice.reducer;

import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "@/store";
import { fetchCourses, fetchCourseById } from "./course.thunks";
import type { Course, CourseData } from "./types";
import { deleteCourse } from "../admin/course/course.thunks";

export interface CourseState {
  courses: Course[];
  pagination: CourseData['offsetMeta'] | null;
  currentCourse: Course | null;
  loading: boolean;
  error: string | null;
}

const initialState: CourseState = {
  courses: [],
  pagination: null,
  currentCourse: null,
  loading: false,
  error: null,
};

const courseSlice = createSlice({
  name: "course",
  initialState,
  reducers: {
    clearError(state) {
      state.error = null;
    },
    setCurrentCourse(state, action: PayloadAction<Course | null>) {
      state.currentCourse = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // fetchCourses
      .addCase(fetchCourses.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCourses.fulfilled, (state, action) => {
        state.loading = false;
        state.courses = action.payload.data;
        state.pagination = action.payload.offsetMeta;
      })
      .addCase(fetchCourses.rejected, (state, action) => {
        state.loading = false;
      })

      // fetchCourseById
      .addCase(fetchCourseById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCourseById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentCourse = action.payload;
      })
      .addCase(fetchCourseById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Failed to fetch course";
      })

      // deleteCourse
      .addCase(deleteCourse.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        deleteCourse.fulfilled,
        (state, action: PayloadAction<string>) => {
          state.loading = false;
          state.courses = state.courses.filter((c) => c.id !== action.payload);
          if (state.currentCourse?.id === action.payload) {
            state.currentCourse = null;
          }
        }
      )
      .addCase(deleteCourse.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Failed to delete course";
      });
  },
});

export const { clearError, setCurrentCourse } = courseSlice.actions;

export const selectCourse = (state: RootState) => state.course;

export { fetchCourses, fetchCourseById, deleteCourse };

export default courseSlice.reducer;

import { createAsyncThunk } from '@reduxjs/toolkit';
import { axiosInstance } from '@/lib/axios';
import { Course } from '@/modules/course/types';

export const createCourse = createAsyncThunk<
  Course,
  FormData,
  { rejectValue: string }
>(
  'adminCourse/createCourse',
  async (formData, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post<Course>('/course', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return res.data;
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Failed to create course';
      return rejectWithValue(message);
    }
  }
);

export const deleteCourse = createAsyncThunk<
  string,
  string,
  { rejectValue: string }
>(
  'adminCourse/deleteCourse',
  async (id, { rejectWithValue }) => {
    try {
      await axiosInstance.delete(`/course/${id}`);
      return id;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to delete course';
      return rejectWithValue(message);
    }
  }
);

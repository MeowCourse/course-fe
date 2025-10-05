import { createAsyncThunk } from '@reduxjs/toolkit';
import { axiosInstance } from '@/lib/axios';
import type { CreateCourse } from './create-course.types';

export const createCourse = createAsyncThunk<
  CreateCourse,
  CreateCourse,
  { rejectValue: string }
>(
  'adminCourse/createCourse',
  async (courseData, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post<CreateCourse>('/course', courseData);
      return res.data;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to create course';
      return rejectWithValue(message);
    }
  }
);
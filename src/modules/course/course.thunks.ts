import { createAsyncThunk } from '@reduxjs/toolkit';
import { axiosInstance } from '@/lib/axios';
import type { GetCoursesQuery, Course, CourseData } from './types';

export const fetchCourses = createAsyncThunk<CourseData, GetCoursesQuery, { rejectValue: string }>(
  'course/fetchCourses',
  async (params, { rejectWithValue }) => {
    try {
      const defaultParams = { page: 1, limit: 10 };
      const queryParams = { ...defaultParams, ...params };
      const res = await axiosInstance.get<CourseData>('/courses', { params: queryParams });
      return res.data;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to fetch courses';
      return rejectWithValue(message);
    }
  }
);

export const fetchCourseById = createAsyncThunk<Course, string, { rejectValue: string }>(
  'course/fetchCourseById',
  async (id, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get<Course>(`/courses/${id}`);
      return res.data;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to fetch course';
      return rejectWithValue(message);
    }
  }
);
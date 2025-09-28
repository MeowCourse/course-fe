import { axiosInstance } from '@/lib/axios';
import type { Course } from './types';
import type { GetCoursesQuery } from './types';

export async function getCourses(params: GetCoursesQuery = {}): Promise<Course[]> {
  const defaultParams = { page: 1, limit: 10 };
  const queryParams = { ...defaultParams, ...params };
  const res = await axiosInstance.get<Course[]>('/courses', { params: queryParams })
  return res.data
}

export async function getCourseById(id: string): Promise<Course> {
  const res = await axiosInstance.get<Course>(`/courses/${id}`);
  return res.data;
}
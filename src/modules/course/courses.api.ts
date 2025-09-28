import { axiosInstance } from '@/lib/axios';
import mockCourses from './mock';
import type { Course } from '@/lib/types';
import type { GetCoursesQuery } from './types';

export async function getCourses(params: GetCoursesQuery = {}): Promise<Course[]> {
  const useMock = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'
  if (useMock) {
    // simulate network delay
    await new Promise((r) => setTimeout(r, 200))
    return mockCourses.filter(course => course.status === "published");
  }

  const res = await axiosInstance.get<Course[]>('/courses', { params })
  return res.data
}

export async function getCourseById(id: string): Promise<Course> {
  const useMock = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'
  if (useMock) {
    await new Promise((r) => setTimeout(r, 200))
    const course = mockCourses.find(c => c.id === id);
    if (!course) throw new Error('Course not found');
    return course;
  }

  const res = await axiosInstance.get<Course>(`/courses/${id}`);
  return res.data;
}
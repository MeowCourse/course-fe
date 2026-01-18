import { axiosInstance } from '@/lib/axios';
import { Course } from '@/modules/admin/course/course.api';

/**
 * Enroll user to a course
 * POST /courses/{courseId}/enroll
 */
export const enrollCourse = async (courseId: string): Promise<Course> => {
  const response = await axiosInstance.post<{ data: Course }>(
    `/courses/${courseId}/enroll`,
    {}
  );
  return response.data.data;
};

import { axiosInstance } from '@/lib/axios';

// Lesson Metadata Interface
export interface LessonMetadata {
  title: string;
  mediaId: string;
  duration: number;
  order: number;
  mediaType: string;
  mediaSource: string;
  youtubeUrl: string;
}

// Chapter Interface
export interface Chapter {
  title: string;
  description: string;
  lessonMetadata: LessonMetadata[];
  totalDuration: number;
  order: number;
}

// Course Interface
export interface Course {
  id: string;
  title: string;
  description: string;
  headline: string;
  thumbnailId: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  isPublic: boolean;
  tags: string[];
  membersId: string[];
  enrolledCount: number;
  viewCount: number;
  likeCount: number;
  commentCount: number;
  rating: number;
  chapters: Chapter[];
}

// Pagination Metadata Interfaces
export interface OffsetMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export interface CursorMeta {
  limit: number;
  nextCursor: string;
  prevCursor: string;
  hasNext: boolean;
  hasPrev: boolean;
}

// Get All Courses Response
export interface GetCoursesResponse {
  data: Course[];
  mode: string;
  offsetMeta: OffsetMeta;
  cursorMeta: CursorMeta;
}

// Get All Courses Request Parameters
export interface GetCoursesParams {
  mode?: 'offset' | 'cursor';
  page?: number;
  limit?: number;
  cursor?: string;
}

// Create Course Request
export interface CreateCourseRequest {
  title: string;
  description: string;
  headline: string;
  thumbnailId: string;
  isPublic: boolean;
  tags?: string[];
  membersId?: string[];
  chapters?: Chapter[];
}

// Get all courses with pagination
export const getCourses = async (params?: GetCoursesParams): Promise<GetCoursesResponse> => {
  const response = await axiosInstance.get('/courses', {
    params: {
      mode: params?.mode || 'offset',
      page: params?.page || 1,
      limit: params?.limit || 10,
      ...(params?.cursor && { cursor: params.cursor })
    }
  });
  return response.data;
};

// Get course by ID
export const getCourseById = async (id: string): Promise<Course> => {
  const response = await axiosInstance.get(`/courses/${id}`);
  return response.data;
};

// Create new course
export const createCourse = async (data: CreateCourseRequest): Promise<Course> => {
  const response = await axiosInstance.post('/courses', data);
  return response.data;
};

// Update course
export const updateCourse = async (id: string, data: Partial<CreateCourseRequest>): Promise<Course> => {
  const response = await axiosInstance.put(`/courses/${id}`, data);
  return response.data;
};

// Delete course
export const deleteCourse = async (id: string): Promise<void> => {
  await axiosInstance.delete(`/courses/${id}`);
};

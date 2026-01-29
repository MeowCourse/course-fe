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
  status: string;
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
  thumbnail?: File;
  isPublic: boolean;
  tags?: string[];
  membersId?: string[];
  chapters?: Chapter[];
}

// Update Session/Chapter Request
export interface UpdateSessionRequest {
  title: string;
  description: string;
  order: number;
}

// Create Lesson Request
export interface CreateLessonRequest {
  title: string;
  order: number;
  mediaId: string;
  duration: number;
  mediaType: string;
  mediaSource: string;
  youtubeUrl?: string;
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
  const formData = new FormData();
  
  // Create payload object with course data
  const payload = {
    title: data.title,
    description: data.description,
    headline: data.headline,
    isPublic: data.isPublic,
    tags: data.tags || [],
    membersId: data.membersId || [],
    chapters: data.chapters || [],
  };
  
  // Add payload as JSON string
  formData.append('payload', JSON.stringify(payload));
  
  // Add thumbnail file if provided
  if (data.thumbnail instanceof File) {
    formData.append('file', data.thumbnail);
  }
  
  const response = await axiosInstance.post('/courses', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

// Update course
export const updateCourse = async (id: string, data: Partial<CreateCourseRequest>): Promise<Course> => {
  const formData = new FormData();
  
  // Create payload object with provided data
  const payload: Partial<Omit<CreateCourseRequest, 'thumbnail'>> = {};
  if (data.title !== undefined) payload.title = data.title;
  if (data.description !== undefined) payload.description = data.description;
  if (data.headline !== undefined) payload.headline = data.headline;
  if (data.isPublic !== undefined) payload.isPublic = data.isPublic;
  if (data.tags !== undefined) payload.tags = data.tags;
  if (data.membersId !== undefined) payload.membersId = data.membersId;
  if (data.chapters !== undefined) payload.chapters = data.chapters;
  
  // Add payload as JSON string
  formData.append('payload', JSON.stringify(payload));
  
  // Add thumbnail file if provided
  if (data.thumbnail instanceof File) {
    formData.append('file', data.thumbnail);
  }
  
  const response = await axiosInstance.put(`/courses/${id}`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

// Delete course
export const deleteCourse = async (id: string): Promise<void> => {
  await axiosInstance.delete(`/courses/${id}`);
};

// Update session/chapter of a course
export const updateSession = async (
  courseId: string,
  chapterId: string | number,
  data: UpdateSessionRequest
): Promise<Chapter> => {
  const response = await axiosInstance.put(
    `/courses/${courseId}/chapters/${chapterId}`,
    data
  );
  return response.data;
};

// Delete session/chapter of a course
export const deleteSession = async (
  courseId: string,
  chapterId: string | number
): Promise<void> => {
  await axiosInstance.delete(`/courses/${courseId}/chapters/${chapterId}`);
};

// Create session/chapter for a course
export const createSession = async (
  courseId: string,
  data: UpdateSessionRequest
): Promise<Chapter> => {
  const response = await axiosInstance.post(
    `/courses/${courseId}/chapters`,
    data
  );
  return response.data;
};

// Create lesson for a chapter
export const createLesson = async (
  courseId: string,
  chapterId: string | number,
  data: CreateLessonRequest
): Promise<LessonMetadata> => {
  const response = await axiosInstance.post(
    `/courses/${courseId}/chapters/${chapterId}/lessons`,
    data
  );
  return response.data;
};

// Update lesson for a chapter
export const updateLesson = async (
  courseId: string,
  chapterId: string | number,
  lessonId: string | number,
  data: CreateLessonRequest
): Promise<LessonMetadata> => {
  const response = await axiosInstance.put(
    `/courses/${courseId}/chapters/${chapterId}/lessons/${lessonId}`,
    data
  );
  return response.data;
};

// Delete lesson for a chapter
export const deleteLesson = async (
  courseId: string,
  chapterId: string | number,
  lessonId: string | number
): Promise<void> => {
  await axiosInstance.delete(
    `/courses/${courseId}/chapters/${chapterId}/lessons/${lessonId}`
  );
};

// Get lesson by ID
export const getLesson = async (
  courseId: string,
  chapterId: string | number,
  lessonId: string | number
): Promise<LessonMetadata> => {
  const response = await axiosInstance.get(
    `/courses/${courseId}/chapters/${chapterId}/lessons/${lessonId}`
  );
  return response.data;
};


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

export interface Chapter {
  title: string;
  description: string;
  mediaIds: Media[];
  totalDuration: number;
  order: number;
}

export interface Media {
  title: string;
  mediaId: string;
  duration: number;
  order: number;
  mediaType: string;
}

export interface CoursePagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface CourseListResponse {
  courses: Course[];
  pagination: CoursePagination;
}

export interface GetCoursesQuery {
  page?: number;
  limit?: number;
}
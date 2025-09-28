export interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  price: number;
  originalPrice?: number;
  thumbnail: string;
  instructor: {
    id: string;
    name: string;
    avatar?: string;
  };
  duration: number; // in minutes
  lessonsCount: number;
  studentsCount: number;
  rating: number;
  reviewsCount: number;
  tags: string[];
  status: 'draft' | 'published' | 'archived';
  createdAt: string;
  updatedAt: string;
  publishedAt?: string;
}

export interface CourseFormData {
  title: string;
  description: string;
  category: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  price: number;
  originalPrice?: number;
  thumbnail: string;
  instructorId: string;
  duration: number;
  lessonsCount: number;
  tags: string[];
  status: 'draft' | 'published' | 'archived';
}

export interface CourseFilters {
  search?: string;
  category?: string;
  level?: string;
  status?: string;
  instructor?: string;
  sortBy?: 'title' | 'createdAt' | 'price' | 'studentsCount' | 'rating';
  sortOrder?: 'asc' | 'desc';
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
  search?: string;
  category?: string;
  level?: string;
  sortBy?: string;
}
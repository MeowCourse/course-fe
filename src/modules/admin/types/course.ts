export type CourseStatus = "draft" | "published" | "archived" | string;

export interface CourseInstructor {
  id: string;
  name: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  headline: string;
  thumbnailId: string;
  isPublic: boolean;
  category: string;
  level: "beginner" | "intermediate" | "advanced" | string;
  price: number;
  thumbnail: string;
  instructor: CourseInstructor;
  duration: number;
  lessonsCount: number;
  studentsCount: number;
  rating: number;
  reviewsCount: number;
  tags: string[];
  status: CourseStatus;
  createdAt: string;
  updatedAt: string;
  publishedAt?: string;
}

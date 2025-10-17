import { z } from 'zod';

export const MediaSchema = z.object({
  title: z.string(),
  mediaId: z.string(),
  duration: z.number(),
  order: z.number(),
  mediaType: z.string(),
});

export const ChapterSchema = z.object({
  title: z.string(),
  description: z.string(),
  mediaIds: z.array(MediaSchema),
  totalDuration: z.number(),
  order: z.number(),
});

export const CourseSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  headline: z.string(),
  thumbnailId: z.string(),
  createdBy: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
  isPublic: z.boolean(),
  tags: z.array(z.string()),
  membersId: z.array(z.string()),
  enrolledCount: z.number(),
  viewCount: z.number(),
  likeCount: z.number(),
  commentCount: z.number(),
  rating: z.number(),
  chapters: z.array(ChapterSchema),
});

export const CoursePaginationSchema = z.object({
  page: z.number(),
  limit: z.number(),
  total: z.number(),
  totalPages: z.number(),
  hasNext: z.boolean(),
  hasPrev: z.boolean(),
});

export const CourseDataSchema = z.object({
  data: z.array(CourseSchema),
  mode: z.string(),
  offsetMeta: CoursePaginationSchema,
});

export const CourseListResponseSchema = z.object({
  courses: z.array(CourseSchema),
  pagination: CoursePaginationSchema,
});

export const GetCoursesQuerySchema = z.object({
  page: z.number().optional(),
  limit: z.number().optional(),
});

// Type inference from schemas
export type Course = z.infer<typeof CourseSchema>;
export type Chapter = z.infer<typeof ChapterSchema>;
export type Media = z.infer<typeof MediaSchema>;
export type CoursePagination = z.infer<typeof CoursePaginationSchema>;
export type CourseData = z.infer<typeof CourseDataSchema>;
export type CourseListResponse = z.infer<typeof CourseListResponseSchema>;
export type GetCoursesQuery = z.infer<typeof GetCoursesQuerySchema>;
